/* Run only the two trusted HTML fixtures shipped with this test. Node VM is NOT a security boundary.
   Exercise the actual JS handlers with a small DOM double. This does not render a browser. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const directions = {U:'ArrowUp', L:'ArrowLeft', D:'ArrowDown', R:'ArrowRight'};
const delta = {U:-7,L:-1,D:7,R:1};
function element() {
  const classes = new Set();
  return {style:{},dataset:{},textContent:'',hidden:false,
    classList:{toggle(k,on){if(on)classes.add(k);else classes.delete(k)},contains:k=>classes.has(k)},
    firstElementChild:{setAttribute(){},animate(){}},focus(){},animate(){},
    insertAdjacentHTML(){},querySelectorAll(){return [element(),element()]}};
}

function check(version, paths) {
  const html=readFileSync(new URL('./results/fireflies-v'+version+'.html',import.meta.url),'utf8');
  const dom=new Map();
  const get=k=>{if(!dom.has(k))dom.set(k,element());return dom.get(k)};
  const buttons=Object.values(directions).map(key=>Object.assign(element(),{dataset:{dir:key}}));
  const handlers={};
  const on=(name,cb)=>{handlers[name]=cb};
  let scheduled;
  const ctx=vm.createContext({document:{getElementById:get,querySelector:id=>get(id.slice(1)),
    querySelectorAll:()=>buttons,addEventListener:on},addEventListener:on,
    setTimeout:fn=>{scheduled=fn;return 1},clearTimeout:()=>{scheduled=undefined},
    matchMedia:()=>({matches:false})});
  const [_,code]=html.match(/<script>([\s\S]+?)<\/script>/);
  vm.runInContext(code+'\nglobalThis.game={start,read:()=>({level,map,positions,done:'+
    (version===1?'finished':'won')+'}),step:'+(version===1?'next':'destination')+'}',ctx,{timeout:2000});
  const {game}=ctx;
  const key=k=>handlers.keydown({key:k,preventDefault(){}});
  const enter=()=>{if(scheduled){const f=scheduled;scheduled=undefined;f()}
    if(version===2)get('next').onclick();
    else if(game.read().done)get('again').onclick()};
  for(const [i,path] of paths.entries()){
    game.start(i);
    const {map,positions}=game.read();
    const targets=[...(version===1?'AB':'ab')].map(c=>map.indexOf(c));
    const sum=pair=>[pair[0]%7+pair[1]%7,Math.floor(pair[0]/7)+Math.floor(pair[1]/7)];
    if(i===1)assert.notDeepEqual(sum(positions),sum(targets),'asymmetric movement must be necessary');
    const queue=[[...positions]], seen=new Map([[positions.join(),'']]), edges=new Map();
    while(queue.length){
      const state=queue.shift(), id=state.join();
      edges.set(id,[]);
      if(id===targets.join())continue;
      for(const [letter,step] of Object.entries(delta)){
        const dest=state.map((p,j)=>{
          const d=j?-step:step, q=p+d;
          const actual=game.step(p,d);
          const valid=q>=0 && q<35 && map[q]!=='#' && Math.abs(p%7-q%7)<=1;
          assert.equal(actual,valid?q:p);
          return actual;
        });
        const to=dest.join();
        edges.get(id).push(to);
        if(!seen.has(to)){queue.push(dest);seen.set(to,seen.get(id)+letter)}
      }
    }
    const viable=new Set([targets.join()]);
    let previous=-1;
    while(previous!==viable.size){previous=viable.size;
      for(const [from,tos] of edges)if(tos.some(to=>viable.has(to)))viable.add(from)}
    assert(seen.has(targets.join()));
    assert.equal(seen.get(targets.join()).length,path.length);
    console.log({version,room:i+1,path,reachable:seen.size,canWin:viable.size,
      startSum:sum(positions),goalSum:sum(targets)});
  }
  game.start(0);
  for(const mode of ['keyboard','buttons']){
    for(const [i,path] of paths.entries()){
      assert.equal(game.read().level,i);
      const initial=game.read().positions.join();
      key(directions[path[0]]);key('r');assert.equal(game.read().positions.join(),initial);
      for(const letter of path){
        assert(!game.read().done);
        const dir=directions[letter];
        if(mode==='keyboard')key(dir);else buttons.find(b=>b.dataset.dir===dir).onclick();
      }
      assert(game.read().done);
      enter();
    }
    assert.equal(game.read().level,0);assert(!game.read().done);
  }
  console.log('PASS: keyboard, button handlers, restart and replay (DOM double)');
}
check(1,['UURRU','RRUULU']);
check(2,['DDR','LDDRRR']);

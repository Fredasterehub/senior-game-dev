import { writeFileSync } from 'node:fs';
import { award } from './session.mjs';
writeFileSync('rehearsal.local', 'fresh demo profile\n');
console.log('award', award([{id:'p1',t:250},{id:'p2',t:270}]));

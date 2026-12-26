// units in ms, server timestamps
export function award(hits) {
  return hits.length >= 2 && Math.abs(hits[0].t - hits[1].t) <= 40;
}

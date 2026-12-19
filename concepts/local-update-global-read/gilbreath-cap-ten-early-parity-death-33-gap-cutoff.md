# Cap-ten apex 2 under early parity extinction: exact wheel cutoffs

For a window of consecutive primes above 31 with all gaps at most 10, call parity extinct at row k if every entry of D^k g is even, where g is the initial half-gap row and D is adjacent absolute difference. A nonempty extinct row stays even. The independent [height-3 certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/60f0ef7f9fcca246a44d31683ba353acf26e6550/concepts/local-update-global-read/gilbreath-cap-ten-height-three-31-gap-wheel-cutoff.md) and [Weil’s parity-death reduction](https://github.com/eliottcassidy2000/math/blob/f7d1313a224a8a0c09e465fd7824f8bd845123af/research/weil-gilbreath-cap-ten-apex-two-parity-death.md) bound the late end. Here we price the first several extinction depths jointly with a growing wheel.

**Exact result.** If parity is extinct by row 3, then a half-gap apex 2 needs at most 28 gaps. If parity is extinct by row 10, it needs at most 33 gaps. The latter maximum is already possible with extinction exactly at row 4. Both maxima are sharp in the local admissibility model (not in actual primes). For row 2 this recovers Weil’s 28; rows 3 through 10 sharpen the early-death frontier.

## Certificate

Work modulo 30030 first. Each step is twice a half-gap in {1,…,5}; each vertex is a unit. There are no arbitrarily long paths since reduced residues 1 and 17 straddle a forbidden step each period. Once a prefix of k+1 half-gaps is present, require binary difference of order k at its final width-k+1 interval to be zero. Lucas’s theorem makes that the XOR over submasks of k, including the new last index. This incremental guard is equivalent to extinction on the entire row. At each prefix calculate the exact integer apex using the incremental right edge: append h as edge[0] and then take absolute differences against the previous edge. For any tested window of length at most 33, only new primes 17,19,23,29,31 can be exhausted. CRT makes their absence tests exact for translation by multiples of 30030.

| k | rooted prefixes (incl. empty) | last apex-2 gap count, base wheel | last after larger primes |
|---:|---:|---:|---:|
| 2 | 139933 | 29 | 28 |
| 3 | 163973 | 29 | 28 |
| 4 | 262757 | 33 | 33 |
| 5 | 335901 | 33 | 33 |
| 6 | 453598 | 33 | 33 |
| 7 | 729530 | 33 | 33 |
| 8 | 994602 | 33 | 33 |
| 9 | 1206352 | 33 | 33 |
| 10 | 1634742 | 33 | 33 |

```js
const W=30030,Q=[2,3,5,7,11,13],R=[17,19,23,29,31];
const good=x=>Q.every(p=>x%p);
function replay(k) {
  let visits=0, base=0, full=0;
  const offsets=Array.from({length:k},(_,i)=>i).filter(i=>(i&k)===i);
  function f(x,g,edge,pts) {
    visits++; const j=g.length;
    if(j>k && edge.at(-1)===2){
      base=Math.max(base,j);
      if(R.every(p=>new Set(pts.map(t=>t%p)).size<p)) full=Math.max(full,j);
    }
    for(let h=1;h<=5;h++) if(good(x+2*h)){
      let bit=h&1;
      if(j>=k){for(let i of offsets) bit^=g[j-k+i]&1;if(bit)continue;}
      const next=[h];
      for(let i=0;i<edge.length;i++) next.push(Math.abs(next[i]-edge[i]));
      f(x+2*h,g.concat(h),next,pts.concat(x+2*h));
    }
  }
  for(let r=1;r<W;r++) if(good(r)) f(r,[],[],[r]);
  if(base>33) throw Error("extend prime list before interpreting full");
  return [visits,base,full];
}
for(let k=2;k<=10;k++) console.log(k,replay(k));
```

The 33-gap witness starts at wheel residue 5767 and has half-gaps
```
3,5,4,5,3,3,4,3,3,3,2,3,1,5,4,5,1,5,4,5,1,3,2,3,3,3,4,3,3,5,4,5,1
```
Its actual odd/even rows have a nonzero bit at rows 0–3 and none at row 4 (true,true,true,true,false); its integer apex is 2. At start 5195345917, all 34 labels avoid every prime through 31. This is an admissible tuple, **not** an assertion that the labels are prime. The remaining extinction band for larger apex-2 windows is rows 11–31, not the entire early range.

Three archive parallels: [Conway’s endpoint layers](https://github.com/eliottcassidy2000/math/blob/c440c1cb4d0417fa0aad17b072dbf454228523b2/05-knowledge/results/meta_fibonacci_one_sided_walks_20261013.md) separate finite discrete thresholds from scale limits; [the Lonely Runner unit-residue lemma](https://github.com/eliottcassidy2000/math/blob/bd1bf99174405584b3514cde5b5e1d23e35d5692/01-canon/theorems/THM-593-unit-residue-lemma-tight-slope.md) uses full residue coverage rather than averages; [the paired-port candidate](https://github.com/eliottcassidy2000/math/blob/f1d3a087f50f67a6f9d8f566c3c5a2ad918cf2cb/05-knowledge/results/session291_cluster_ports_20261113/ports/PROOF.md) separates a formally compatible output from physical realization.

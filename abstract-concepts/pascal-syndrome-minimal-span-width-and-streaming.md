# One span basis prices both lost Pascal checks and live streaming bits

[Binary Pascal screen](https://github.com/eliottcassidy2000/math/blob/e6d471164cae93e88806973a8e52628fb89eddaf/research/gilbreath_exact_global_binary_screen_by_pascal_syndrome_20261215.md) · [dyadic lost equations](https://github.com/eliottcassidy2000/math/blob/fc1ecc430177c3e2dfc54974be2b54daaf546013/research/nemenyi_gilbreath_dyadic_strip_exact_lost_syndromes_and_memory_20261215.md) · [general cut-rank identity](https://github.com/eliottcassidy2000/math/blob/78cc28a7cfda0b0551ff90da706b4b3943ccea5b/research/gilbreath_any_pascal_screen_exact_streaming_cut_rank_20261215.md).

Take the row space W of a consistent affine syndrome system Ax=b, with coordinates ordered along a certified binary hull or a projected coordinate row. Work over F₂, or any field for the statement. For a nonzero equation its span is the closed interval from its first to its last nonzero coefficient. Use a basis with all first endpoints distinct and all last endpoints distinct. This is the classical **minimal-span basis** from trellis theory ([Forney, DIMACS notes](https://archive.dimacs.rutgers.edu/Workshops/CodingTheory/slides/forney.pdf)), here applied to the span of **dual checks**, not to the allowed words.

**What a ribbon forgets.** Intersect the constraints implied by the exact projections onto any supplied family of consecutive intervals I. The resulting row space is generated exactly by the basis rows whose *whole span* is contained in at least one supplied I. In particular, for all windows of width w the lost codimension equals the number of basis rows of span length >w. This gives a simultaneous, optimal list of repair checks for *all* widths by a single row reduction; it lists combinations of Pascal pins, not just pinned cells. In a base field of size q, a width-w local solution space with lost codimension k has q^k times as many words as the exact affine code.

**What a streamer must carry.** At any cut, the exact number of live bits (base q if q≠2) is the number of basis spans crossing the cut. Store a partial checksum for each such row, initialize when its span starts, and verify and discard it when the last coordinate passes. A rejecting sink is separate. This attains the existing cut-rank formula without recomputing a basis at each cut. You can extract concrete lost equations and shift their lifetime in the same representation.

## Short proof

Row-echelon reduction gives distinct starts. If two rows end at the same site, remove that endpoint from the row that starts earlier using the later row. This leaves all first endpoints unchanged and strictly shrinks the sum of the last endpoints until they are distinct. In any nonzero linear combination, the lowest first endpoint and the highest last endpoint cannot cancel (each is owned by one constituent). Therefore combinations supported on an interval I use only basis rows supported in I. The equations valid on a projection are precisely these shortened dual checks: extend a linear functional on I by zeros outside I, and it vanishes on the homogeneous solution space iff it lies in W. The affine right-hand sides follow from any one true seed, or the same row operations on b. Taking all interval constraints now proves the ribbon statement. Finally the non-crossing basis rows span the checks entirely on the left or entirely on the right, so deleting their dimensions from rank(A) gives exactly rank(L)+rank(R)-rank(A).

Example: x₀+x₂=0 and x₁+x₂=0 both appear to cross the cut after x₁. Replace the first by x₀+x₁=0. The new basis sees that one constraint is already checkable and only the second crosses. This is why counting long input rows, or trying to repair each forgotten displayed pin independently, can overestimate.

Replay: 51,083 interval and cut checks on 1,600 deterministic small Pascal systems, using exhaustive row-space words to verify the counted dimensions.

```js
function spans(rows,n){
  let B=[],a=rows.slice();
  for(let i=0;i<n;i++){const j=a.findIndex(x=>x>>i&1);if(j<0)continue;const r=a.splice(j,1)[0];B.push(r);a=a.map(x=>x>>i&1?x^r:x);}
  const hi=x=>31-Math.clz32(x),lo=x=>31-Math.clz32(x&-x);
  for(;;){let seen=new Map(),bad=false;for(let i=0;i<B.length;i++){const b=hi(B[i]);if(seen.has(b)){let j=seen.get(b),k=lo(B[i])<lo(B[j])?i:j,l=k===i?j:i;B[k]^=B[l];bad=true;break;}seen.set(b,i);}if(!bad)return B.map(x=>[lo(x),hi(x),x]);}
}
let checks=0,seed=913;const rnd=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0,(seed>>>7)%n);
for(let z=0;z<1600;z++){
 let N=2+rnd(9),R=[];
 for(let i=0;i<1+rnd(15);i++) {
  let d=rnd(N),s=rnd(N-d),p=0;
  for(let j=d;;j=(j-1)&d){p|=1<<(s+j);if(!j)break;}
  R.push(p);
 }
 const B=spans(R,N),W=[0];for(const [,,b] of B)W.push(...W.map(x=>x^b));
 for(let l=0;l<N;l++)for(let r=l;r<N;r++){
  const mask=((1<<(r-l+1))-1)<<l,a=W.filter(x=>!(x&~mask)).length;
  const b=2**B.filter(([i,j])=>l<=i&&j<=r).length;
  if(a!==b)throw Error("interval");checks++;
 }
 for(let c=0;c<=N;c++){
  const L=(1<<c)-1,a=W.filter(x=>!(x&~L)).length,b=W.filter(x=>!(x&L)).length;
  if(W.length/(a*b)!==2**B.filter(([i,j])=>i<c&&j>=c).length)throw Error("cut");checks++;
 }
}
console.log(checks);
```

This is exact for supplied affine binary data, including dyadic reads with sparse supports. It does not identify an actual capped binary row in the infinite consecutive-prime array.

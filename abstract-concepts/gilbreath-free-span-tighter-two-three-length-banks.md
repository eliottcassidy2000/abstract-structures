# With trusted total span, optimal prime-apex observers need only lengths 2 and 3 respectively

On eleven half-gaps of actual consecutive primes, with ordered mod-12 labels and the exact full span supplied noiselessly, the [Hardy boundary witness](https://github.com/eliottcassidy2000/math/blob/bcaa26a7bd5c8149b540f9ca824905b44741000b/research/hardy-gilbreath-eleven-gap-free-span-exact-17-bank.md) and [Fermat's interior singleton witnesses](https://github.com/eliottcassidy2000/math/blob/a1b72b5e719ab531e639ef21fc9b1084c4e2b3ab/research/fermat-gilbreath-actual-prime-eleven-gap-optimal-prism-bank.md) give price ceil(11h/2) for required distance h=3 or 4, if a graph with that many reads and the appropriate cut minimum exists. Specifically:

- One lie: **17 reads with lengths at most 2**, a sharp improvement on the previously given length-2/3/4 bank if adjacent spans are permitted.
- One lie and one erasure: **22 reads with lengths at most 3**, also the exact maximum-span minimum.

The contracted boundary class (0,11) has its own opposite-apex pair with the authenticated span preserved, while every interior singleton has a separate same-span pair. Thus all eleven contracted degrees must be at least h; even repeated reads of the free span itself cannot help. At site 1, span-one edges give at most two neighbors and span-two edges at most three. These force the sharp maximum lengths in the two cases. No contraction loses the physical length: endpoints 0 and 11 are still different literal sites for each chosen read.

## Explicit certificates

```js
const E3=[[0,1],[0,2],[1,2],[1,3],[2,3],[2,4],[3,5],[4,5],[4,6],[5,7],[6,7],[6,8],[7,9],[8,9],[8,10],[9,10],[10,11]];
const E4=[[0,1],[0,2],[0,3],[1,2],[1,3],[1,4],[2,3],[2,4],[3,5],[4,5],[4,6],[5,6],[5,7],[6,8],[6,9],[7,8],[7,9],[7,10],[8,9],[8,10],[9,10],[10,11]];
for(let [E,h,size,width,cuts] of [[E3,3,17,2,13],[E4,4,22,3,15]]){
 let min=Infinity,count=0;
 for(let m=1;m<1024;m++){
  let f=i=>i===0||i===11?0:(m>>(i-1))&1;
  let c=E.filter(([i,j])=>f(i)!==f(j)).length;
  min=Math.min(min,c); count+=c===h;
 }
 if(min!==h||count!==cuts||E.length!==size||Math.max(...E.map(([i,j])=>j-i))!==width)
   throw Error('certificate');
}
```
The finite exhaustive check enumerates every nontrivial cut up to complement in the contracted graph, not only singleton or interval cuts. The graphs recover relative heights despite the specified faults by the integral difference code, after translating the site 11 potential by the known total span. For arbitrary positive tapes the same certificates apply; the lower bound is actual-prime, using the pinned witnesses above. No general leading-wall statement.

Three archive lenses: [cut versus cycle](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/cut-vs-cycle-is-the-universal-seam-mac-mini-S7.md) suggests keeping the actual seam rather than the list of degrees; [distance-Cayley-graph unification](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/distance-graph-unification-s683.md) suggests optimizing the literal cost of permitted edge lengths; [simple-zero jet torsion](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/jc-simple-zero-jet-response-torsion-ladder-codex-20260803.md) suggests retaining the same authenticated boundary while changing the readout. These are mechanism analogies, not theorem transfers.

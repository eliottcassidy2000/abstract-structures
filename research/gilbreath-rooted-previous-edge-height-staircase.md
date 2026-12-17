# Previous-edge heights extend three rooted certificates

The first **1,000 / 10,000 / 100,000** primes now certify **60 / 284 / 1,784** arbitrary further appends of positive ordinary even gaps at most **34 / 72 / 114**, respectively. Each adds one guaranteed append beyond the [moving-height criterion](https://github.com/eliottcassidy2000/math/blob/daa8fb589683d2b6e13ed5000793d79b004dd016/research/heraclitus-gilbreath-height-staircase-pascal-budget.md). This is a finite uniform extension for bounded synthetic continuations, not a bound on the actual next prime or an indefinitely renewable certificate.

## Use the older height and the newer parity

Write a_i for the previous half-gap edge and z_i for the present one. By the [two-append comparison](https://github.com/eliottcassidy2000/math/blob/f41751c5550fa504ac8882206b58c914b3089701/research/gauss-gilbreath-two-append-matching-veto.md), z_(i+1)=|z_i−a_i|, so

    z_i − sum_{h>i} z_h ≤ a_i − sum_{h≥i+2} z_h.

A gate protected by this inequality need not have a small **new** driver z_i. The present last driver is at most one because the present append already passed; if the inequality is at most one at all earlier positions, the next safe interval is hole-free.

At width j measure depths relative to the original binary cutoff, as in the moving-height proof. Form the drain cutoffs T_l(j−1) at the *preceding* width, with T_0=0, using the [parallel drain](https://github.com/eliottcassidy2000/math/commit/558b8913caef49f59db45a31db870d4363f32727). The previous driver in [T_(l−1),T_l) is at most K−l+1. At the *current* width j, certify its tail at index T_l(j−1)+1 by the [exact Pascal minimum](https://github.com/eliottcassidy2000/math/blob/6bf79d0506e8a8086d15c32da1e54e06acf29e72/research/fermat-gilbreath-exact-pascal-suffix-weight-dyadic-recursion.md). The +1 is necessary because h≥i+2 and the last driver in the band is at T_l−1. If that tail guarantees at least K−l odd entries, no driver in the band can open a hole. The previous binary band needs no tail charge. The criterion also ensures total charge at least K−1: either the first-band test supplies it, or a deeper band already supplies it and ends the scan. Hence the present safe interval contains all proposed half-gaps ≤K for the **next** append.

At j=59, 283, 1783 the first two checked tail weights are respectively (12,39), (8,110), and (27,787); each suffices. The preceding certificates guarantee survival to each of these widths for every bounded continuation, so the extra append follows by induction. At the next tested width the lagged test alone stalls in each case; this is not a failing continuation.

## An exact four-position integer tile

There is also a local strengthening of the old matching veto, independent of Pascal. For nonnegative drivers a,b,c, the least possible sum of four successive orbit values under these three folds is exactly

    a+c+2 max(0,b−a−c).

If y is the second value, then for y≤a the cheapest first value is a−y, and the last pair costs c+2 max(0,|y−b|−c). Minimize with y=min(a,b). For y>a the first value is a+y, and since x↦max(0,|x−b|−c) is 1-Lipschitz, the sum there is no smaller than the lower branch's value at y=a. Ordinary disjoint pairs give only max(a+c,b). In particular the tile (0,1,0) guarantees two units, not one. A suffix path dynamic program can pack disjoint one-, two- and four-position tiles with weights 0, the intervening driver, and the formula above. It gives an integer lower bound at least as strong as the old matching veto, but does not assume chosen tiles can be minimized simultaneously.

## Replay

Use the pinned primeEdge and exact routines cited above, and append:


```js
function stageshy(a,K,j,d) {
 const n=a.length,next=new Int32Array(n+1);next[n]=n;
 for(let i=n-1;i>=0;i--)next[i]=a[i]?i:next[i+1];
 const T=[0];for(let l=1;l<K;l++){
  const u=T[l-1]; T.push(u<n?next[u]+j-d:n+j);
 }
 const trace=[];
 for(let l=K-1;l>=1;l--){
  const q=T[l]+d,w=q<n?exact(a.slice(q),j):0;
  trace.push([l,q,w]);
  if(w<K-l)return {pass:false,trace,n};
  if(w>=K-1)break;
 }
 return {pass:true,trace,n};
}

for(const [N,j,wants] of [[1000,59,[12,39]],[10000,283,[8,110]],[100000,1783,[27,787]]]){
 const {bin,K}=primeEdge(N), a=stageshy(bin,K,j,1);
 if(!a.pass||String(a.trace.map(x=>x[2]))!==String(wants)
    ||stageshy(bin,K,j+1,1).pass)throw Error(JSON.stringify({N,j,a}));
}
function block4(a,b,c) { return a+c+2*Math.max(0,b-a-c); }
function quartetReplay(){
 let count=0;for(let a=0;a<=16;a++)for(let b=0;b<=16;b++)for(let c=0;c<=16;c++){
   let minimum=Infinity;
   for(let x=0;x<=a+b+c+1;x++){
    const y=Math.abs(x-a),z=Math.abs(y-b),w=Math.abs(z-c);
    minimum=Math.min(minimum,x+y+z+w);
   }
   if(minimum!==block4(a,b,c))throw Error([a,b,c,minimum]);
   count++;
 }
 return count;
}

if(quartetReplay()!==4913)throw Error("quartet count");
```

Three archive transfers: [Pythagorean parameter charts](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/05-knowledge/results/twin_pythagorean_124_20261026/tree/check_tree.py) suggest retaining the source coordinate when comparing adjacent states; [nested Moore edge grids](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/05-knowledge/results/nested_moore_shells_edge_grid_20261126/nested_shells.py) distinguish a condition inside a shell from its exterior charge; and [capped tournament path enumeration](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/session197/unrestricted-target/verify.py) suggests stopping once the exact demand is reached. The atlas's **staircase address versus survival** distinction is realized here as a different edge for the height cap and for the parity lower bound.

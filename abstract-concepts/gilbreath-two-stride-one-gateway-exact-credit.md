# The two-stride streaming reset has one gateway, then an exact Pascal credit

This connects [Shannon's marked streaming reset](https://github.com/eliottcassidy2000/math/blob/594ef5f1141c15264e0d74bef0d0d3d0ecfbcca9/research/shannon-gilbreath-streaming-two-stride-reset-65536.md) to the [sharp quadratic prefix deadlines](https://github.com/eliottcassidy2000/abstract-structures/blob/cfedbac271e9e9c635b3327acf0cf9a4ee26f5ef/abstract-concepts/gilbreath-quadratic-prefix-all-live-deadlines.md). It is an identity for the **bound algorithm**, not equality of every bound with an attainable prime height.

Fix a prior binary reset depth d and append one marked half-gap. Let y_r be the new rightmost cell at depth r and let b_0,b_1,... be the *reverse of the entire old binary row at depth d*. Write p_i=⊕_{s⊆i} b_s, with the subset relation on binary addresses. Then y_(d+i+1)=|y_(d+i)−p_i|. This follows from the ordinary update and Lucas parity on the certified older prefix. At d+1, still apply both the one- and two-stride bound: the second outer parent is at depth d−1 and can improve the result. Call the resulting upper bound U.

**Exact reduction.** At any depth ≥d+2 the two-stride bound is redundant (until the new diagonal is binary, when we stop). To prove it let the old two driver bits be a,b; their XOR is the two-stride outer driver because it is the other parent of the older binary one-step recurrence. More explicitly, at depth r−2 the two older parents ending at j−2 and j−1 are x,a, and the driver at depth r−1 ending at j−1 is b=x⊕a, so x=a⊕b. If the previous valid same-parity interval has upper endpoint V≥2, the two-step one-stride upper endpoint is V−a−b as long as V−a≥1; that inequality is automatic. This endpoint is at most V−(a⊕b), the two-stride upper bound. If V≤1 the interval is the binary singleton x0, and direct XOR gives identical endpoints for both formulas. One-step transporting an entire same-parity interval by |x−p| is exact as an interval image; the possible reflection is only at 0. Its lower endpoint is the parity-adjusted distance from p to the interval.

It follows that if the entry at d is not binary and U>1, the first certified reset is at d+1+T, where T is the shortest prefix length of p_1,p_2,... containing U−1 ones. If the interval ends sooner the algorithm has no certificate from this step. The rule follows because each 1 decreases any upper endpoint ≥2 by one, and each 0 preserves it. Below 2 the two binary states are invariant as a set. The resulting finite reset depth of the streaming algorithm is **identical**, not merely bounded by a second algorithm. Beyond the gateway, no numeric interval or two-stride scan is needed: select a hit in a Boolean word. Exhaustive local replay over all parity-matched intervals up to height 256 and four driver pairs gives 66,564 cases; a separate 10,000 seeded binary-row mini-replay reproduces the first certified thresholds.

**Implication for the proof program.** One can seek a growing partial-sum lower bound for the *rooted* facing parity word only after charging U at the gateway. A quadratic-block lower prefix F ≥ U−1 suffices if the block begins immediately after the gateway; for a later block subtract any already certified credit. After q exceptional point flips inside the tested block, use F−q. There is no claim that every old binary row yields an adequate block or that the observed prime tapes renew forever.

## Three older cross-checks

* [Extremal polyomino chirality](https://github.com/eliottcassidy2000/math/blob/f1dcacb944c82bf82c49dfef5004e3f14adccadb/research/weil-level-five-polyomino-chirality-and-bernoulli-hull-correction.md): the entire two-arm placement is needed before quotienting by reflection; here the only nonbinary two-arm check left is at the gateway.
* [Three-drift divisor-fiber Lorenz test](https://github.com/eliottcassidy2000/math/blob/f1dcacb944c82bf82c49dfef5004e3f14adccadb/04-computation/lrc14_three_drift_mixed_lorenz_activity_thm2928.py): a whole sorted load ledger reduces to breakpoints. Our tail ledger similarly reduces to jump positions, but its jumps are in given numerical order, not sorted.
* [Hexagon and full transposition charts](https://github.com/eliottcassidy2000/math/blob/f1dcacb944c82bf82c49dfef5004e3f14adccadb/research/euler-permutation-parity-hexagon-masking-law.md): the six-edge and full charts have different clocks although both keep parity. Here the same caution distinguishes the number of distinct live addresses from the XOR of a whole interval.

## Finite replay of the binary tail

```js
function test(N){let cases=0,gate=0,seed=32867;
const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>12)%n;
for(let i=0;i<N;i++){
 const d=rnd(8), n=9+rnd(18), b=Array.from({length:n},()=>rnd(2)),L=[],U=[];
 // Synthetic valid cone at the known reset row; pre-reset two-stride upper
 // K chosen at or above every attainable first-step value in this test.
 let low=rnd(8),high=low+2*rnd(8),gateVal=Math.max(high-b[0],b[0]-low);
 let t0=0,t1=0,H=high,l=low,D=b.slice(),E=b.slice(); 
 const T=(lo,hi,p)=>[Math.max((lo^p)&1,lo-p,p-hi),Math.max(hi-p,p-lo)];
 while(H>1&&t0<n){
   let [k,h]=T(l,H,D[0]); 
   if(t0>0){const outer=Math.max(U[t0-1]-E[0],E[0]-L[t0-1]);h=Math.min(h,outer);E= D.map((x,j)=>x^D[j+1]).slice(0,-1);}
   L.push(l);U.push(H);l=k;H=h;t0++; D=D.map((x,j)=>x^D[j+1]).slice(0,-1);
 }
 if(high>1){t1=1;if(gateVal>1){let c=0;for(;t1<n;t1++){let z=0;for(let j=t1;;j=(j-1)&t1){z^=b[j];if(!j)break;}c+=z;if(c>=gateVal-1){t1++;break;}}}}
 if(t1!==t0)throw Error([b,low,high,t0,t1]);cases++;
}return cases;}
console.log(test(10000));
```

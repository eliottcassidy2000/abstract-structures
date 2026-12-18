# Even every comparison sign misses the first Gilbreath hit

**Definition.** For an odd-prime half-gap vector g, each gate takes the right input minus the left, records its sign (including zero), and passes up its absolute value. The left hit is the first positive depth at which the left value exceeds 1. We require all earlier positive-depth left values to equal 1. Keep the full sign triangle, exact first and last half-gaps, exact physical span, the entire ordered half-gap vector mod 8, and the exact terminal apex.

## Shortest actual-prime example

The six-prime windows
```
5563381 5563387 5563391 5563399 5563483 5563487
9377107 9377113 9377117 9377141 9377209 9377213
```
have half-gap rows (3,2,4,42,2) and (3,2,12,34,2), and the *complete* sign rows are respectively identical at each depth: `-++- / +++ / +- / -`. The left heights are (1,1,35,1) and (1,9,3,1), for hit depths 3 and 2. Both spans are 106 and both final apexes 1. The minimality in width is exact without a prime search: the first sign, first height 1 and first letter determine the second letter; with the last letter and the sum, widths up to four are then fully determined. This strengthens the [two edge sign collars](https://github.com/eliottcassidy2000/math/blob/08088adf61cf85bb56d1e649f14de2c3bdac0db7/research/gilbreath-both-signed-collars-first-hit-sharp-five-gaps.md) at the same optimal width, not the different [exact ordinary-difference collar](https://github.com/eliottcassidy2000/abstract-structures/blob/44a63d3787a64e7aadd4bb270a4eee0dfaffed46/abstract-concepts/gilbreath-two-signed-collars-first-zero-sharp-width.md) readout.

## Sharp common-wheel span in the width-five model

The least span for a pair with the stated controls, and with the union of the two translated offset sets admissible at every prime, is **102**. The witness is (1,2,4,41,3) versus (1,2,12,33,3). These are admissible half-gap rows, not asserted to occur consecutively on the primes. Their common complete sign rows are `+++- / +++ / +- / 0`; their left heights are (1,1,34,0) and (1,9,2,0). Their union offsets are {0,2,6,14,30,96,102}, missing a residue at 2,3,5,7, and there are too few offsets for an obstruction at a larger prime.

For arbitrary input precision M, use (1,2,4,41+4K,3) and (1,2,4+K,41+3K,3) with K a positive multiple of 840M. Each vector (1,2,c,d,3) in this family satisfies c>=4 and d>3c−5, with subsequent unsigned rows
```
(1,c−2,d−c,d−3)
(c−3,d−2c+2,c−3)
(d−3c+5,d−3c+5)
(0).
```
The complete gate signs therefore match, but c=4 gives hit 3 and c>=5 gives hit 2 here. The two tapes have equal span and identical ordered residues mod M and mod 8. At small primes their translated offsets reduce to the first arm at K=0, a subset of the admissible width-five union above. The two translated sets have at most seven points in their union. No theorem on consecutive-prime realization follows.

## Reproducible exhaustive lower check

Each span is twice the positive sum t. Enumerate a and b=a±1, then c,d, with e computed from the sum. Earlier unit heights and the definition of hit are explicitly checked. The full sign triangle and all numerical controls except the target define the buckets. Two width-five tapes in a bucket agree on their first two and last source values and on their sum, so their translated union has at most seven points. It suffices to test primes up to seven. This code also independently checks the actual-prime windows by trial division.

```js
const off=g=>{let x=0;return [0,...g.map(z=>x+=2*z)]};
function trace(g){
  let a=g,L=[],S=[];
  while(a.length>1){const q=a.slice(1).map((v,i)=>v-a[i]);S.push(...q.map(Math.sign));a=q.map(Math.abs);L.push(a[0]);}
  return {L,S,h:L.findIndex(v=>v>1)+1,x:a[0]};
}
const key=(g,q)=>[g[0],g[4],...g.map(x=>x%8),...q.S,q.x].join();
function wheel(g,h){return [2,3,5,7].every(p=>new Set([...off(g),...off(h)].map(v=>v%p)).size<p);}
function minsum(){
  for(let t=5;t<=51;t++){
    const map=new Map();
    for(let a=1;a<t;a++)for(const b of [a-1,a+1])if(b>0)
    for(let c=1;a+b+c<t-1;c++)for(let d=1;a+b+c+d<t;d++){
      const g=[a,b,c,d,t-a-b-c-d],q=trace(g);
      if(!q.h||q.L.slice(0,q.h-1).some(x=>x!==1))continue;
      const k=key(g,q),prev=map.get(k)||[];
      if(prev.some(r=>r.q.h!==q.h&&wheel(g,r.g)))return t;
      prev.push({g,q});map.set(k,prev);
    }
  }
}
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;}
const A=[3,2,4,42,2],B=[3,2,12,34,2],u=trace(A),v=trace(B);
if(minsum()!==51||key(A,u)!==key(B,v)||u.h!==3||v.h!==2)throw Error("readout");
for(const [p,g] of [[5563381,A],[9377107,B]]){
  const o=off(g),r=Array.from({length:o.at(-1)+1},(_,j)=>j).filter(j=>prime(p+j));
  if(o.join()!==r.join())throw Error("not consecutive");
}
```

**Independent archive tests.** [Aliquot doubling](https://github.com/eliottcassidy2000/math/blob/7b0ad26834c24f9d41f37c488b70f6e2f39b3c6e/05-knowledge/results/session78_fourth_power_aliquot_20261027/ALIQUOT.md) retains the divisor sum of the odd part as an exact carry. Analogously, the chosen five-gap sign cone needs one actual middle amplitude. [The sixty-clock](https://github.com/eliottcassidy2000/math/blob/1db47033a7417c4aa48f85c24118f7c239ad073c/01-canon/theorems/THM-4035-sixty-clock-separation-and-finite-kakeya-spine.md) recovers the phase with two tail coefficients, yet not the winning track; here the complete sign word recovers a linearity cone but not the hit inside it. The [quasicrystal/clock tangent atlas](https://github.com/eliottcassidy2000/math/blob/a868b63ff04258f237b1204c9b5abbf935d350b6/05-knowledge/hypotheses/HYP-2131-lrc-tangent-atlas-prime-2.md) suggests separating doubling from odd chart data; our explicit common-wheel congruences check the odd primes independently, rather than assuming dyadic agreement controls them.

This is neither a guarded-product obstruction nor a proof or failure of the Gilbreath wall at prime 2.

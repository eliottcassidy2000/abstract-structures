# Two extremal Gilbreath triangles force a large gap between them

The atlas's [nonoverlapping triangles](https://github.com/eliottcassidy2000/abstract-structures/blob/c6b42c246733cae4083a4d662e12aae7da6ad54c/abstract-concepts/gilbreath-marked-prime-comparisons/two-hot-extremal-disjointness.md) rules out a common gap for the four deepest two-hot templates at normalized cap 8 or 9. [The packing theorem](https://github.com/eliottcassidy2000/math/commit/bce39ebf56e6784a3f7634c6b58244ecf55bd302) gives a stronger endpoint-only separation using seven small primes. The additional step here tests **whether the intervening gaps can stay small**: some raw normalized gap between the extremals must be at least 12. In particular there is at most one such extremal window in an entire admissible cap-11 strip. There is no restriction on the total number of hot sites in the strip.

Use half-offset coordinates: a normalized digit g increases the offset by g+1. A wheel-admissible tape omits at least one residue at every wheel prime. Any consecutive-prime segment above 23 is admissible for the primes used below. No claim of existence of either extremal in the actual primes is needed.

## 1. The gap between the two templates

The four gap words, in order, are:
- `01013212232221202108701231012322212312`
- `21013212232221202108701231012322212312`
- `21321222321013210780120212223221231010`
- `21321222321013210780120212223221231012`

First exclude literal overlapping words using mod 19: each possible suffix–prefix join exhausts 19, even after removal of one shared observed offset. This agrees with the [independent overlap audit](https://github.com/eliottcassidy2000/math/commit/eb0826b4ad65b8f87fcdd48684bdfef7bbe6f811).

Let a and b be the templates' half-offset lists, starting at zero. If L≥0 is the distance from the last offset of a to the first of b, the joined endpoint lists are a and a_last+L+b. Compatibility is equivalent to them omitting a common residue at every tested prime. The least possible L for the six-prime endpoint bank {3,5,7,11,19,23} is 300187, before testing the intervening positions. Unlike a fixed full-word admissibility test, this keeps the same translation of b in all prime charts. The minimum is over all 16 ordered pairs and all nonnegative integer translations. Its attainment means only that the two lists themselves fit the six tests, not that a spacer exists or that L is the true optimum for actual primes.

## 2. A forced forbidden interval inside the spacer

At each prime p in B={3,5,7,11,13,17} choose one residue r_p omitted by the whole strip. By CRT all choices are a translate of the condition “not divisible by any prime in B,” with period 255255. The twelve consecutive integers 19052 through 19063 are each divisible by a prime in B. It follows that *every* 255255 consecutive possible starts contains the start of twelve consecutive missing half-offsets. Since L≥300187, one such run lies strictly between the last offset of the first template and the first offset of the second. The observed offsets on either side of that run are consecutive on the tape, separated by at least 13. Their normalized raw digit is thus at least 12. For actual consecutive primes this says there must be an intervening prime gap of at least 26, not merely a lower bound on the distance between occurrences.

This combines two different roles of a wheel: forcing a distant common phase for two marked objects, then using an unavoidable hole of the wheel to rule out a bounded-step path between them. It is not an outer-boundary cover for arbitrary defects, nor does it control the prime-3 apex.

## Replay

```js
const W=["01013212232221202108701231012322212312","21013212232221202108701231012322212312","21321222321013210780120212223221231010","21321222321013210780120212223221231012"];
const A=W.map(w=>{const a=[0];for(const g of w)a.push(a.at(-1)+Number(g)+1);return a;});
const P=[3,5,7,11,19,23];
const mod=(x,p)=>(x%p+p)%p;
let min=Infinity, winner;
for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 const a=A[i],b=A[j], z=a.at(-1);
 for(let h=1;h<38;h++)if(W[i].slice(h)===W[j].slice(0,38-h)){
  let f=Array(19).fill(0),x=0;f[0]++;
  for(const g of W[i]+W[j].slice(38-h)){x=(x+1+Number(g))%19;f[x]++;}
  if(Math.min(...f)<2)throw Error("overlap");
 }
 const masks=P.map(p=>{
  const miss=x=>{const r=Array(p).fill(true);for(const e of x)r[e%p]=false;return r;};
  const u=miss(a),v=miss(b);
  return Array.from({length:p},(_,L)=>u.some((val,r)=>val&&v[mod(r-z-L,p)]));
 });
 for(let L=0;L<=300187;L++)if(masks.every((row,k)=>row[L%P[k]])){
  if(L<min){min=L;winner=[i+1,j+1];}
  break;
 }
}
if(min!==300187||String(winner)!=="4,2")throw Error("separation");
const B=[3,5,7,11,13,17],M=B.reduce((a,b)=>a*b,1);
if(M!==255255||min-12<M)throw Error("fit");
for(let n=19052;n<=19063;n++)if(B.every(p=>n%p))throw Error("blocked run");
```

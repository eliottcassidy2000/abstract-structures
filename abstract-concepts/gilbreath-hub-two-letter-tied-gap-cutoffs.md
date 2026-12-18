# Tied largest gaps have an exact two-letter cutoff test

[Atlas baseline](https://github.com/eliottcassidy2000/abstract-structures/blob/b31ed421b7d910dcf2a7f77e8bfc9926ba537ee2/abstract-concepts/gilbreath-periodic-hub-optimal-two-word-alphabet.md) and [composite carry law](https://github.com/eliottcassidy2000/math/blob/f3c019ad7441be8acb544064815415938b9e9cac/research/hardy-gilbreath-periodic-hub-fixed-composite-cofactor-law.md) retain the marked slot of each optional endpoint. In a two-letter alphabet an optional endpoint is present in exactly one of the two words. An interval inside a single mandatory gap can have empty interior precisely when it contains no pair of optional points with opposite labels and equal slots. Necessity is immediate; for sufficiency choose, independently at each slot, the opposite of its unique forbidden letter if it has one. This does not ask two different windows to share the same physical witness.

## Threshold test

For each mandatory gap list its boundary and optional coordinates in order. For threshold L keep only the inclusion-minimal candidate intervals of length >=L with endpoints in that list. Enlarging an interval can only add conflicts, so a gap of length >=L is achievable iff at least one listed interval has no conflict. At a large prime period q>2M², each opposite-label pair inside an interval contributes the reduced rational slope (b_i−b_j)/(o_i−o_j). Denominators and numerators are units mod q; distinct rational slopes cannot alias. The set of slopes reducing achievable capacity below L is **the intersection of the slope sets of all the listed intervals**, across all mandatory gaps. For period sq with fixed lift u, discard pairs that disagree in the additional carry mod s before forming each set. This is exactly the marked test, not a count of unmarked overlaps.

With d the largest mandatory gap, threshold d tests every tied widest gap. Threshold d−1 additionally tests each full gap of width d−1 and each possible unit trim of a widest gap. An exact one-unit drop is in the first intersection and not the second. In the {11,96} alphabet at prime periods, all 2,880 unit classes give 5,821 slopes when one uses opposite-label pairs in one widest gap, 5,652 after requiring all widest gaps, and 5,504 after the d−1 test. Thus 148 exceptional class/slope pairs lose exactly one unit in the divided-offset clock. There are 138 tied unit classes, 108 immune at the first threshold. For example class 41 has three width-258 gaps: their lists are {2/157}, {2/1587}, and empty. At class 193 slope 23/1971 drops the width from 290 to 289. These are chamber capacities, not claims about actual consecutive primes or a shared witness across windows.

## Separate implication for the balanced width-39 Fano problem

The [two-cell congruence](https://github.com/eliottcassidy2000/math/blob/011b66c848bde137eaf752585313537f711812c6/research/littlewood-septenary39-invariant-denominator-eight.md) says that any fully Fano-invariant integral multiset realizing dD has 4 dividing d. For a hypothetical unscaled integral bank B with stabilizer H in the marked Fano group G of order 168, summing the distinct translates of B gives a fully invariant integral multiset realizing [G:H]D. Hence 4 divides [G:H], so |H| divides 42; in particular even a Klein-four subgroup is impossible, without requiring an element of order four. The [Singer exclusion](https://github.com/eliottcassidy2000/math/blob/26bfd8e38857d6cc89b2b19ea14c317a09ebc047/research/septenary39-fano-symmetric-integer-lift-exact-eight.md) rules out order seven, leaving |H| in {1,2,3,6}. This does not decide existence of B.

## Archive transfers

- [Endpoint-transfer private columns](https://github.com/eliottcassidy2000/math/blob/0bef8c6c6ebeb96d57cea6cc6145baa3b8aa87ca/01-canon/theorems/THM-356-endpoint-transfer-witness-criterion.md): a widest gap without any opposite-label lock plays the role of a private witness. An empty slope set certifies the whole class at that threshold.
- [Aliquot versus Collatz carry](https://github.com/eliottcassidy2000/math/blob/5319ac5ed3710bfb441067ef97d1f295195e56ee/05-knowledge/results/collatz_two_carries_typology_20260927.md): test which operation creates carry information and which only caps or discards it. Here the extra cofactor read can delete a rational lock but cannot create one.
- [Fibonacci repair on a conflict path](https://github.com/eliottcassidy2000/math/blob/9d2271acc232bc9146c91eab30977360d0f55d37/05-knowledge/results/chanpak_graceful_ternary_20261115/FIBONACCI_REPAIR.md): a compatibility bit survives across adjacent switch pairs. The chamber analogue is to keep the slot's forbidden letter until the last point using it is past, rather than retaining just the number of active slots.

## Exact replay

Use the generator in the pinned atlas baseline through its definition of O, then run:

```js

const M=10010,gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);
const X=O.map(w=>w.map(o=>o/6));const A=X[11],B=X[96],S=new Set(B),K=new Set(A),C=A.filter(o=>S.has(o)),U=[...A.filter(o=>!S.has(o)),...B.filter(o=>!K.has(o))],split=A.length-C.length;
let stats=[0,0,0,0,0,0],example=null;
for(let a=1;a<M;a++)if(gcd(a,M)===1){
 const b=U.map(o=>a*o%M),bp=C.map(o=>o===M?M:a*o%M).sort((x,y)=>x-y);
 const d=Math.max(...bp.slice(1).map((p,i)=>p-bp[i]));
 const mats=[];
 for(let j=1;j<bp.length;j++)if(bp[j]-bp[j-1]===d){
   const lo=bp[j-1],hi=bp[j],pts=b.map((t,i)=>i).filter(i=>lo<b[i]&&b[i]<hi).sort((i,j)=>b[i]-b[j]);
   const slopes=(l,h)=>{const s=new Set;for(const i of pts)if(i<split&&l<b[i]&&b[i]<h)for(const j of pts)if(j>=split&&l<b[j]&&b[j]<h){let n=b[i]-b[j],e=U[i]-U[j],g=gcd(n,e);if(e<0)g=-g;s.add(n/g+'/'+e/g);}return s;};
   const nd=[lo,...pts.map(i=>b[i]),hi];
   mats.push([lo,hi,slopes(lo,hi),nd[1]===lo+1?slopes(lo+1,hi):null,nd.at(-2)===hi-1?slopes(lo,hi-1):null]);
 }
 const intersect=S=>[...S[0]].filter(t=>S.slice(1).every(Y=>Y.has(t)));
 const wide=intersect(mats.map(m=>m[2]));
 const near=intersect(mats.flatMap(m=>m.slice(2).filter(Boolean)).concat(bp.slice(1).flatMap((hi,j)=>{
 const lo=bp[j]; if(hi-lo!==d-1)return [];
 const r=new Set;for(let i=0;i<split;i++)if(lo<b[i]&&b[i]<hi)for(let j=split;j<b.length;j++)if(lo<b[j]&&b[j]<hi){let n=b[i]-b[j],e=U[i]-U[j],g=gcd(n,e);if(e<0)g=-g;r.add(n/g+'/'+e/g);}return [r];})));
 stats[0]+=mats.length>1;stats[1]+=mats.length>1&&!wide.length;stats[2]+=mats[0][2].size;stats[3]+=wide.length;stats[4]+=near.length;stats[5]+=wide.length-near.length;
 if(!example && wide.some(t=>!near.includes(t)) && mats.length>1) example={a,d,wide,near,mats:mats.map(m=>[m[0],m[1],m[2].size])};
}
if(stats.join()!=='138,108,5821,5652,5504,148')throw Error(stats); console.log(stats);
```

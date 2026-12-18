# The Petersen register with two bad bits: four Boolean checks versus seven XORs

Start with the six physical bits of the [Petersen observer](https://github.com/eliottcassidy2000/math/blob/3dcb74190f4f0728ee372f23a72d2dfe4dcec354/research/project-zeros-five-flag-petersen-exact-repair-observer.md), keeping the balance column. Checks are appended physical reports and can themselves be faulty. The target is row identification, not joint realization of the original pair laws. Two wrong bits require minimum Hamming distance five.

**Exactly four arbitrary Boolean checks suffice, but exactly seven XOR checks are needed.**

## Arbitrary checks

The ten rows have initial pairwise distances two or four. The appended strings must therefore all be distinct, which costs at least four bits. For a construction use the Kneser model on pairs from Z/5: map T_i to {i,i+2} and U_i to {i+3,i+4}. Disjoint pairs are precisely the Petersen edges, as is checked by the outer cycle, five spokes, and inner star. Give each row the five-bit incidence vector of its pair and omit one coordinate. Distinct pairs remain distinct; disjoint pairs still differ in at least three appended coordinates. Thus distance five holds for adjacent and nonadjacent rows.

## XOR checks

Give the six input coordinates check columns a_0,…,a_5 in F₂^s. All 15 two-coordinate differences occur among the physical rows, and all 15 four-coordinate differences occur too (exact replay below). The conditions are precisely:
1. The six check columns have pairwise Hamming distance at least three.
2. Their 15 pair sums are distinct. Pairs sharing a column cannot have equal sums by condition 1; disjoint pairs collide exactly when their four-column sum is zero, the forbidden distance-four alias.

Thus the labels must form a six-element Sidon set with minimum Hamming distance three. Translation preserves both properties, so one column may be zero. There is no such set in F₂^6: the exact sorted search below examines all eligible extensions of zero, with a pair sum conflict pruned as soon as it occurs. This excludes shorter banks by zero padding. In F₂^7, the columns with integer masks 0,7,25,42,53,75 meet both conditions.

## Archive connections

- [May endpoint incidence](https://github.com/eliottcassidy2000/math/blob/0bef8c6c6ebeb96d57cea6cc6145baa3b8aa87ca/07-reflections/endpoint-collisions-as-incidence-not-adjacency-s95.md): a difference mask belongs to coordinates even if the graph assigning state neighbors is on rows.
- [July Kikuchi difference palettes](https://github.com/eliottcassidy2000/math/blob/f9870965f45cc8d1ba386331a331f6fc47e60446/05-knowledge/hypotheses/HYP-7027-even-cover-kikuchi-bridge-t1540-probe.md): use the actual XOR difference rather than only a graph distance.
- [December Pasch trade](https://github.com/eliottcassidy2000/math/blob/009f42ee057f73b4910a319b3d7967f6cad62a00/research/hypergraph-pasch-trade-pairwise-gram-frobenius-marked-cokernel.md): higher-order collision constraints can remain after all pairwise separation tests pass. Here the new obstruction is exactly a zero sum on four columns.

## Exact replay (JavaScript)

```js
const T=Array.from({length:5},(_,i)=>32|(1<<i)|(1<<((i+1)%5)));
const U=T.map((x,i)=>(x^32)|(1<<((i+3)%5))), R=[...T,...U];
const pc=x=>x.toString(2).replaceAll("0","").length;
const D=[...new Set(R.flatMap((x,i)=>R.slice(i+1).map(y=>x^y)))];
if(D.filter(x=>pc(x)===2).length!==15||D.filter(x=>pc(x)===4).length!==15)throw Error('masks');
const pair=(i,s,t)=>(1<<((i+s)%5))|(1<<((i+t)%5));
const N=[...T.map((_,i)=>pair(i,0,2)),...U.map((_,i)=>pair(i,3,4))].map(x=>x&15);
const A=[0,7,25,42,53,75];
for(let i=0;i<10;i++)for(let j=0;j<i;j++){
 const d=R[i]^R[j], extra=A.reduce((v,a,k)=>d&(1<<k)?v^a:v,0);
 if(pc(d)+pc(extra)<5 || pc(d)+pc(N[i]^N[j])<5) throw Error('upper');
}
const P=Array.from({length:64},(_,i)=>i).filter(x=>pc(x)>=3);
function search(V,start,old){
 if(V.length===6)return V;
 for(let j=start;j<P.length;j++){
   const x=P[j], delta=V.map(v=>v^x);
   if(delta.some(y=>pc(y)<3||old.includes(y)))continue;
   const r=search([...V,x],j+1,[...old,...delta]); if(r)return r;
 }
 return null;
}
if(search([0],0,[]))throw Error('length six');
```

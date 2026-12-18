# Mixed faults in the cap-42 Gilbreath prime flags

For the same 113 candidate pairs, correct **one incorrect individual bit** and up to e erased whole shifts, with the erased positions known. All primes through the selected ceiling are read at each purchased shift. The exact lexicographic optima (ceiling first, then shifts) are:

| Erased shifts e | Least ceiling | Fewest shifts there | Optimal shift sets |
|---:|---:|---:|---:|
| 0 | 41 | 7 | 3 |
| 1 | 41 | 12 | 21 |
| 2 | 47 | 13 | 23 |
| 3 | 59 | 14 | 9 |

At ceiling 43 the one-erasure case drops to ten shifts, with two optimal sets. Example shift banks at the three mixed optima:
```
e=1: 0 2 42 54 68 80 120 150 152 194 200 228
e=2: 0 2 42 54 68 80 120 144 150 152 194 200 228
e=3: 0 2 42 54 68 80 120 144 150 152 194 200 222 228
```
These are examples, not necessarily nested optimal choices beyond these shown cases.

For a pair, let w(h) be the number of differing prime bits at shift h. For a fixed bank J, the worst surviving Hamming distance is exactly the sum of its w(h) minus the sum of its e largest w(h). Indeed erasing those shifts attains the lower bound. Then one-error correction is equivalent to that distance being at least 3 on every pair. The pair (33330042299,50488944059) has surviving distances 1, 2, and 2 at the previous ceilings 37,43,53, for e=1,2,3 respectively, even with all shifts. At cap 41 a different pair (43283383739,44088493499) illustrates why counting total bits alone fails: 3 of its 6 differing bits are all at shift 152.

This extends [the individual-flag and whole-shift results](https://github.com/eliottcassidy2000/abstract-structures/blob/722391bcfa63cf0d7cb5226a17d15634acfdc0d3/abstract-concepts/gilbreath-cap42-prime-flag-one-error-sharp-ceiling.md). The [uncapped four-prime necessity for pure shift erasure](https://github.com/eliottcassidy2000/math/blob/84bd03ffb2977559d72de014eeb681dd8edf6695/research/ramanujan-gilbreath-cap42-four-prime-robust-replacement.md) is a different objective; the table does not minimize the number of primes. The [sixth-moment Prouhet puncturing budgets](https://github.com/eliottcassidy2000/math/blob/ef5e21939e88811c7ec6cd4225264f560e082baa/research/weil-prouhet-degree-six-sharp-two-and-three-erasures.md) protect a gcd after deleting write operators, not a Hamming-distance separation after deleting reports. Neither yields a prime-correlation estimate.

## Replay

Use A and H from the linked individual-flag replay.
```js
const P=[5,11,13,17,19,23,29,31,37,41,43,47,53,59];
const rows=c=>A.map(([n,m])=>H.map(h=>P.filter(p=>p<=c&&
 (((n+h)%p===0)!==((m+h)%p===0))).length));
const d=(r,e)=>r.reduce((s,x)=>s+x,0)-r.slice().sort((a,b)=>b-a)
 .slice(0,e).reduce((s,x)=>s+x,0);
function census(c,e){
 const R=rows(c).sort((a,b)=>d(a,e)-d(b,e));
 let best=17,count=0;
 for(let z=1;z<65536;z++){
  const J=H.flatMap((_,i)=>z>>i&1?[i]:[]);
  if(J.length>best||!R.every(r=>d(J.map(i=>r[i]),e)>=3))continue;
  if(J.length<best){best=J.length;count=0;}count++;
 }
 return [best,count];
}
for(const [c,e,b,n,prior] of [[41,1,12,21,37],[47,2,13,23,43],[59,3,14,9,53]])
 if(census(c,e).join()!==[b,n].join()||Math.min(...rows(prior).map(r=>d(r,e)))>=3)
  throw Error('cutoff');
if(census(43,1).join()!=='10,2')throw Error('price');
```

## Archive transfers

- [Staircase strips](https://github.com/eliottcassidy2000/math/blob/c81ebafa90713acb2c8c7dca53184c89490f6f94/07-reflections/two-models-staircase-recursion.md): treat all free arcs with the same upper vertex as one erasure packet. The same subtraction gives the exact error margin on any restricted tiling code.
- [Constant-q cubic ramification](https://github.com/eliottcassidy2000/math/blob/a537f17d4d7398305e8b155855df9b8aa93db00f/01-canon/theorems/THM-3962-constant-q-product-curve-ramification-unit-obstruction.md): the old proof requires distinct punctures, not total ramification weight. A high-weight point cannot replace dispersed support, just as three differences at one shift all disappear in one erasure.
- [Marked Paley7 port action](https://github.com/eliottcassidy2000/math/blob/365ab0530036ac6b005386c696db2a6fa3806604/05-knowledge/results/session69_prime_ports_power_aliquot_20261026/README.md): mark a quotient slot before counting differences. Representative-free orbit counts can lose which observations disappear together, as the marked `(a,B,C)` law makes explicit.

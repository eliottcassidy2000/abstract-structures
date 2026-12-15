# The six Petersen seams form a saturated permutahedron

In the [Paley nine-clock](https://github.com/eliottcassidy2000/math/blob/0d8544b5afd1590091fe17849e9db764a984969a/research/paley-nine-duad-exchange-six-petersens-and-final-spheres.md), minimal marked repairs are spanning trees of KG(6,2). For symbol i let x_i count tree edges crossing the deletion of the five duads containing i. An edge joins two disjoint duads and contributes once to each of four seam counts. The full attainable set, not just its convex hull, is
`conv{permutations of (5,7,7,10,13,14)} ∩ Z^6`.
There are **172 sorted profiles and 40,392 named profiles**. Equivalently the sorted seam component counts fill the integer points of the permutahedron on (1,3,3,6,9,10), since the Petersen forest has x_i−4 components. The integer-point sufficiency below is computer-certified, with every actual witness supplied.

## Six subset budgets simultaneously

For a given k-set S of symbols give each exchange edge weight equal to the number of its four symbols in S. The minimum sum on S is the minimum tree cost. Kruskal gives the increments in tree rank at weights 0 through 4:
  
| k | increments | sum |
|--:|:--|--:|
| 0 | 14,0,0,0,0 | 0 |
| 1 | 9,5,0,0,0 | 5 |
| 2 | 3,10,1,0,0 | 12 |
| 3 | 0,9,5,0,0 | 19 |
| 4 | 0,0,13,1,0 | 29 |
| 5 | 0,0,0,14,0 | 42 |
| 6 | 0,0,0,0,14 | 56 |

This table can be verified by the verifier below, or by counting components after admitting each weight tier. In the k=2 row the weight-zero core is precisely the three disjoint edges on opposite tetrahedral edges. The [marked divisor comparison](https://github.com/eliottcassidy2000/math/blob/271b0550bc298ced1085e1ea78ee10a66a6773f4/research/paley-nine-joint-petersen-seam-bottom-layer-divisor-chart_20261215.md) labels these as (p,qr), (q,pr), (r,pq): the tag is the extra U copy in the old [F=U+S balance](https://github.com/eliottcassidy2000/math/blob/1b91742ce55a202b73c80d56561ba56d00b503a6/05-knowledge/results/arithmetic_braids_20260917_divisors.md), not a second occurrence in the ordinary squarefree divisor set. The three edges correspond to the three zero-cost ranks, not to three interchangeable scalar units in the final repair. Mark any two symbols first, and even when their subtotal is optimized, the remaining four counts still need the k=3,4,5 tests. For example, (5,7,7,8,14,15) passes the first three lower-prefix tests but fails the fourth and fifth.

A single tree achieves all the prefix bounds, with symbol labels 0 through 5 and edges
`23–45,24–35,25–34,13–45,14–35,15–34,12–45,14–25,12–35,03–45,04–35,05–34,02–45,01–45`.
Relabel to put arbitrary priorities in descending order. Summation by parts shows that this permuted tree minimizes every linear priority objective: all prefix coefficients of the objective are nonnegative, and the total is fixed. This proves the convex hull claim. The finite witness test is needed for the stronger assertion that no integer interior profile is missing. There is no assertion that a tree is determined by its profile or that the profile is uniform under a uniformly chosen tree.

## Deterministic witness and rank verifier

Node, no dependencies. The masks are certificates, not samples; each checked mask is a different edge subset representing the corresponding sorted profile.

```js
'use strict';
const assert=(b)=>{if(!b)throw new Error('certificate failure')};
const V=[],E=[],pc=x=>x.toString(2).replaceAll('0','').length;
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)V.push((1<<i)|(1<<j));
for(let u=0;u<15;u++)for(let v=u+1;v<15;v++)
 if(!(V[u]&V[v]))E.push([u,v,V[u]|V[v]]);
function forest(){
 const p=V.map((_,i)=>i), root=i=>p[i]===i?i:(p[i]=root(p[i]));
 return (u,v)=>{u=root(u);v=root(v);if(u===v)return false;p[u]=v;return true};
}
const low=[0,5,12,19,29,42,56];
for(let k=0;k<=6;k++){
 const join=forest();let sum=0,c=0;
 for(let w=0;w<=4;w++)for(const [u,v,m] of E)
  if(pc(m&((1<<k)-1))===w&&join(u,v)){sum+=w;c++}
 assert(c===14&&sum===low[k]);
}
const cert=`
1fc920820820 1f4d20820810 1e6b20820420 1f4c60820420 1f4990820820 1e6990820810 1f58a0420820 1e6d20820404
1f45a0820220 1f4a48820810 1dcd10820820 1f5910420420 1f4990420410 1f4a90420810 1ee908220810 1f4d20408210
1fc508420420 1dc950810810 1d98e0420820 1e29e0408410 1e9710220420 f6d10820820 1f4990120810 1f1984820820
1f4d20420110 1d6a84820420 1e49d0820110 1e5ca0060820 1e6d04420404 1d6d04810808 1cec84420810 166790820420
1f58a04100a0 19eca0808220 1ccf02420804 1d7520810090 1f1d080a0801 ee988404820 156ba0120404 1f2b01120408
ced42810820 1f4590802090 17c5a0088220 139b88420420 1743c1220420 f9c90108060 1f4920830820 1f4920830420
1e6920828420 1e4d20820c08 1e6920430820 1e4d30820804 1dc930820220 1ec890820c20 1e4990830220 1e4d20228420
1f4520430820 1e6918820802 1e45b0420810 1e5510c20810 1d98a8820820 1e2aa0230820 1f4508820c04 1d4b08830804
1d6848428420 1d19a0830204 1e6490610208 1ec910920820 1e4990920810 1e6884a20820 fc920830420 1e4d0c820220
1c5960920410 1569b0820820 f4988c20820 1e690c820802 ea9a0830820 1e6928808120 1f4920420411 1d1aa4820810
1d2984c20410 ee918220820 1e6502430420 1e68a84100a0 1dc464420808 1e2d200a0604 ce988820a04 14aba0818820
17c848420602 176920120c04 176904230820 1f4912110810 176162810820 1ac990920404 1e4d04204c20 f0ea08208a0
15e908822210 15cd02c10820 1d4c41424820 14ed30402808 166cb0090804 154f08a20120 135a98808810 1d49a2048404
1ce484908202 ee505820404 7c708120c20 e6584402620 1ae320064404 e6560202424 1c6544805204 13a1e2050208
1e8934120820 e6938820120 135920c20c20 749a8830820 1f4820170810 1958b0824420 1e4a21908810 d29a2c20820
1c2b02d20820 176829820804 e6921a20804 1ec10ac04820 1a4d38060420 1c6860820324 199872820420 1cc531804820
144b90830920 e1d18420828 1e0c8c118820 1c6922210908 e470822c820 192c9a808808 193920c30041 1b8894820920
9e9300b0820 76890424c10 ce890520818 1d8906220828 198aac120810 14e90880e820 e5882420a0c 11aca8910820
ea51c804808 1cc1901a0224 a4d58310810 174910108611 f1308130490 a8d9c108420 1ac1814a0860 126a81610828
125ca0468104 43782910a08 4c9b4c20104 162895128810 94b38520090 18c90c510430 1cc092506820 56322830908
e0c90312830 13c221a28120 16c132410190 d24a2606820 c3850911830 ad811432801 185460052d20 20ddca10120
46d2005c320 9f28122c02 98a11116a10 1a0902682584
`.trim().split(/\s+/);
let num=0,named=0;
function profiles(a,s){
 if(a.length===6){
  if(s!==56)return;
  const mask=BigInt('0x'+cert[num++]),join=forest(),deg=Array(6).fill(0);
  let c=0;
  for(let i=0;i<E.length;i++)if((mask>>BigInt(i))&1n){
   const [u,v,m]=E[i];assert(join(u,v));c++;
   for(let j=0;j<6;j++)deg[j]+=(m>>j)&1;
  }
  assert(c===14&&deg.every((d,i)=>d===a[i]));
  let permutations=720;
  for(const x of new Set(a))for(let j=2;j<=a.filter(y=>y===x).length;j++)permutations/=j;
  named+=permutations;return;
 }
 for(let v=a.at(-1)??5;v<=14;v++)
  if(s+v>=low[a.length+1]&&s+(6-a.length)*v<=56&&s+v+(5-a.length)*14>=56)
   profiles([...a,v],s+v);
}
profiles([],0);assert(num===172&&cert.length===172&&named===40392);
```

## Return to the Gilbreath wheel: price partial coverage

The earlier [shared-phase lower bound](https://github.com/eliottcassidy2000/math/blob/3954dc152e9eec529ac8ddc7bdf2ba1209a7fb92/research/gilbreath-synchronized-wheel-simultaneous-chain-envelope_20261215.md) makes every marked parity chain use one common starting address. The same argument quantifies *partial* coverage. Use disjoint maximal same-parity chains of singleton units (a singleton has neither neighboring integer a unit). In a synchronized gap walk, every step is odd, and its component order never decreases, so at most one distinct unit can be visited per translated copy of such a chain. For an arc of the lifted line [A,A+D], a k-chain [a,b] therefore forces at least
`max(0, k − max(0, floor((A+D−a)/W) − ceil((A−b)/W)+1))`
omitted unit classes. Sum over the disjoint chains before minimizing over A modulo W. This is a lower bound for the walk, not a characterization of allowable walks; unlike the seam profiles there is no integral-sufficiency claim. Singletons of chain length one may be ignored and can only strengthen the bound.

At W=15,015, spans 15,014 / 30,029 / 45,044 / 60,059 force at least **815 / 137 / 39 / 5 distinct missing classes**, respectively. The bounds minimize the chain-only test. At W=4,849,845 the eight maximal chains of length seven alone force span at least 32,881,465 *if* that larger wheel is synchronized and all its unit classes are covered. This does not put that modulus into the already certified prime range. Neither statement proves Gilbreath or improves an explicit location cutoff without additional prime input.

Replay: list the units in sorted order around the wheel, flag u if both gaps to its neighboring units exceed one, and group consecutive flagged units along even gaps. Use the actual integer lift for wraparound. To minimize the deficit use the sum at A=0 and sweep changes at the two residues a−D and b+1 for each chain, evaluating its contribution at A and A−1. For the length-seven full-coverage bound, if D=6W+s, the cyclic interval [A,A+s] must meet all eight chain intervals. With disjoint intervals, the shortest such arc begins at one chain's right endpoint and ends at the preceding chain's left endpoint, along the positive circular direction. The largest excluded arc is 1,067,450, giving s≥3,782,395.

## Three archive transfers

- [Collatz frieze carries](https://github.com/eliottcassidy2000/math/blob/f0b6e24d1f82a38b04b1bf2391e37aaa1e1e1a79/01-canon/theorems/THM-4604-collatz-words-are-the-reducible-locus-carries-are-the-extension-cocycle-and-traces-only-hear-the-tuning.md): traces retain the diagonal counts but not a merge witness; in the repair, the edge masks are the witness that remains when the seam priorities change.
- [The reversible Zeckendorf 65 register](https://github.com/eliottcassidy2000/math/blob/53b85013d95db7db4dddf01e45e73895adf919af/05-knowledge/results/second_orientation_petersen_65_20261209/replay.cjs): exact coverage is tested in the ordered pair of residues, not by surjectivity of each coordinate. The 172 masks are the analogous joint coverage certificates, and the count is for a different object.
- [Square-sum/Pollock root letters](https://github.com/eliottcassidy2000/math/blob/45712c279dd3a0f203b41dac564aa422e16b944b/05-knowledge/results/pollock_pell_square_letters_20261128/README.md): an odd reflection word fixes a start, an even word charges an alternating sum; replacing a word by its letter counts loses the constraint. The same warning applies to ordering wheel visits within a chain.

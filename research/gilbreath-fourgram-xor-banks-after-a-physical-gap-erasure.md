# One erased physical gap changes all eight XOR distance budgets

This is a different noise model from the [optimal independent-report XOR banks](https://github.com/eliottcassidy2000/math/blob/0943aff5d9a1d0c4c678fc784d4a16d714359468/research/gilbreath-fourgram-count-optimal-xor-banks-and-fanin.md). Fix distinct nonempty pools of the five hidden bits (gaps 5–9), using record-chosen thresholds as in the pinned four-gram model. One physical gap is erased and its address is flagged. **Every pool touching that gap is lost**, even if another gap in it distinguishes the candidates. Require distance d among still-available reports, so one further report error means d=3, and one further report error plus one further erasure means d=4.

| Surviving distance d | Minimum installed pools | Number of optimal banks |
|---:|---:|---:|
|1|3|18|
|2|6|73|
|3|9|54|
|4|12|35|
|5|15|1|
|6|20|27|
|7|24|1|
|8|30|1|

Higher distances are impossible. The three-pool clean example has masks 5,8,16, meaning {5,7}, {8}, {9}. A nine-pool one-lie example has masks 4,5,8,9,13,16,18,19,20; each touches at most three raw gaps. Masks are binary with slots 5–9 in low-to-high order. Counts distinguish those five physical labels and identify only permutations of the reports.

## Exact reduction and lower bounds

The possible differences between the two threshold vectors, when their failure depths differ, are precisely the six realized supports **17,20,24,28,30,31**, by the [six-support result with common-wheel witnesses](https://github.com/eliottcassidy2000/math/blob/85364f9638e37db9c088355e2869bd145abcc891/research/gilbreath-fourgram-xor-pools-complete-distance-budget.md). For each support δ and erased gap e, let C(e,δ) be the pools whose e-bit is zero and whose dot product with δ is one. Each C has size eight: deleting one coordinate leaves a nonzero linear form on four bits. The 30 indexed constraints give 26 distinct sets, all size eight. A bank has the desired distance precisely when it contains at least d from every such set. Existence of a common-wheel witness for each support makes these necessary even though the upper bound allows separate start phases.

Equivalently, maximize the number of *omitted* pools subject to taking at most 8−d from every C. The exact replay branches on one physical pool at a time. On choosing omission, if a constraint saturates, its remaining members are forced installed, so they can be removed from the omission search. For pruning, choose disjoint pieces of the available set by intersecting a constraint with the available pools and deleting its piece before choosing another. Subtract each piece's capacity deficit from the number of possible extra omissions. Because the pieces are disjoint, the deficits add; because the pruning inequality is strict, equal optima are retained. This is a finite exhaustive calculation on named pool masks, independent of the size of any half-gap.

At d=8 there is also a direct proof. For any nonzero proper pool pick an absent gap e. The six supports span the five-dimensional bit space, so some support has odd dot product with this pool; it is forced by the size-eight constraint it belongs to. The all-five pool is never available and is the sole unnecessary mask.

A *wrong* raw input is not the same as a flagged erasure: with one unflagged wrong physical threshold bit, no bank of such XORs can distinguish a distance-two witness, because the two corrupted raw vectors themselves can coincide before pooling. Increasing the number of pools cannot repair that ambiguity.

## Three archive perspectives

- [Hadamard row-deck complements](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/RowDeck.tex#L196-L224): classify the surviving measurements after the same named omission, rather than mixing complementary deletion cases.
- [Finite tensor invariant generation](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/PowerTests.tex#L384-L455): generation and the cost of a generating bank are different questions. Full rank in the intact bit space does not pay for any of the 26 punctured distances.
- [Marked multiscale period probes](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex): retain the same marked object in joint tests. One lost raw source removes correlated observations, rather than an independently chosen set of erased reports. This is a methodological analogy only.

No result here asserts consecutive-prime realization or a proof of Gilbreath.

```js

const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
function solveComp(I,cap){
 let best=-1,count=0,sample=0, nodes=0;
 let R=Array.from({length:31},(_,i)=>I.map((m,j)=>(m>>i&1)?j:-1).filter(j=>j>=0));
 const capacity=I.map(()=>cap);
 function go(avail,k,M){
  nodes++;
  if(!avail){if(k>best){best=k;count=0;sample=M;}if(k===best)count++;return;}
  if(k+pc(avail)<best)return;
  let B=avail, lim=0;
  // A disjoint partition of available bits into pieces of constraints bounds the additional size.
  while(B){let s=0,l=0;
   for(let j=0;j<I.length;j++){const U=B&I[j],t=pc(U)-capacity[j];if(t>l){l=t;s=U;}}
   if(l===0)break;lim+=l;B&=~s;
  }
  if(k+pc(avail)-lim<best)return;
  let bit=0,score=-1;
  for(let U=avail;U;U&=U-1){let b=U&-U,i=31-Math.clz32(b),u=R[i].reduce((s,j)=>s+20/capacity[j],0);if(u>score){score=u;bit=b;}}
  avail&=~bit;
  const i=31-Math.clz32(bit);let A=avail;
  for(const j of R[i])if(!--capacity[j])A&=~I[j];
  go(A,k+1,M|bit);
  for(const j of R[i])capacity[j]++;
  go(avail,k,M);
 }
 if(cap===0){const m=0x7fffffff^I.reduce((s,x)=>s|x,0);return [pc(m),1,m,0];}
 go(0x7fffffff,0,0);return [best,count,sample,nodes];
}

const D=[17,20,24,28,30,31], C=[];
function parity(x){let p=0;while(x){x&=x-1;p^=1;}return p;}
for(let i=0;i<5;i++)for(const d of D){
 let m=0;
 for(let p=1;p<32;p++)if(!(p>>i&1)&&parity(p&d))m|=1<<(p-1);
 C.push(m);
}
const I=[...new Set(C)];
if(I.length!==26||I.some(m=>pc(m)!==8))throw Error("constraint rows");
const want=[[3,18],[6,73],[9,54],[12,35],[15,1],[20,27],[24,1],[30,1]];
for(let d=1;d<=8;d++){
 const [cut,count,removed]=solveComp(I,8-d),bank=0x7fffffff^removed;
 if(want[d-1].join()!==[31-cut,count].join()||C.some(x=>pc(x&bank)<d))throw Error("budget "+d);
}

```

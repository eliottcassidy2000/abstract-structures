# Binary-only Pell branch reads: three clean bits, seven with one lie

**Proved for the critical mod-41 sharp-join family.** The object being recovered is the **branch only**, not the exponent. A physical read is one chosen shifted 199 or 601 raw board, followed by a fixed binary predicate of its address. The two original boards are [individually branch-blind at every precision](https://github.com/eliottcassidy2000/math/blob/a0da43f3f9654f248487dd25378d7e1cf18b4080/research/collatz-pell-two-blind-raw-boards-199-601-recover-branch.md). As earlier work shows, [full residue replies](https://github.com/eliottcassidy2000/math/blob/17bc6a7b0c2197c36af58fbe0b1df8ba4c7ecd7a/research/collatz-folded-pell-reads-sharp-adversarial-error-and-erasure-budget.md) cost four reads for one lie when recovering branch **and** phase; that does not imply a four-*bit* protocol.

**Exact fixed binary budget:** 3 bits without faults, 5 with one flagged erasure, 7 with one arbitrary wrong bit, and 9 with one wrong bit plus one flagged erasure. The clean budget of 3 is also sharp with feedback. On the natural subclass of predicates depending only on the calibrated phase mod 5, the full table for target separation d=1,...,12 is:

```
d:     1  2  3  4  5  6  7  8   9  10  11  12
reads: 3  5  7  9 11 13 15 17  20  21  24  25
```

Here d=2t+s+1 corrects t wrong bits and s flagged erasures. The same read counts for d=1–8,10,12 are sharp even allowing arbitrary predicates of the first raw residue. The two exceptional lower bounds (20,24) are only for the mod-5 predicate subclass; arbitrary predicates there have brackets 19–20 and 23–24. No adaptive optimality is claimed for noisy binary reads.

## How to wire the binary reads

On each board identify an observed residue by its *even-branch name* z (its even e mod 25). At 199 the odd-branch state j is named 3−j; at 601 it is named 15−j. A physical shift by Δ advances the exponent by δ=Δ mod 25 on both branches. Choose Δ as a nonnegative multiple of the earlier guard period (coprime to 25) so the shifted witness is still on the required rung and critical coarse cell. If h is a five-bit mask, report h at (z−δ) mod 5. The two responses become h(j) and h(c−j) with c=3−2δ or 15−2δ modulo 5. Every center is available, with five distinct shifts per center at each prime. We never reread a (prime,shift mod 25) pair in the displayed certificates.

For example the seven-reading mask/center recipe is (2,11), (4,12), (1,12), (1,9), (2,13), (0,5), (1,10), written as (c,h) with integer masks. Every even/odd pair of five-phase signatures differs in at least three bits. Decode to the branch with a compatible signature within the fault budget. Individual bits remain identically distributed on the two branches; the joint signatures carry the information. This uses shifted copies, not several physical reads of an unchanged raw seed.

## Lower bounds and finite certificates

For a fixed bank take independent uniform phases in the two branches. A binary query has the same probability p of returning one on both. The expected cross-branch distance per bit is 2p(1−p)<1/2 because both phase sets have odd size 25. Minimum cross-branch distance d therefore needs at least 2d+1 bits. For clean adaptive recovery in two queries, the more likely first-answer fiber has mass strictly above 1/2 on *both* branches. No second blind binary read can assign all of that even fiber one answer and all of the odd fiber the opposite answer: its two overall marginal distributions could not then agree.

For the mod-5 subclass each row contributes at most 12 to the sum of the 25 cross-distances, and contributes an even integer. At d=9 and 19 rows the surplus above 25d is at most 3; at d=11 and 23 rows it is at most 1. But both baselines 25d are odd, so at least one even entry must occur in the cross-distance matrix. The parity of a cross-distance is the XOR of the two codeword parities; a nonempty set of even entries in the 5-by-5 matrix has size at least 5 (a nonzero XOR row/column pattern). Each such entry increases the sum by at least one above odd d. This excludes 19 and 23 in the restricted class. At d=12 the 25-row product bank takes every center and every cyclic translate of one two-point mask; each cross-distance is exactly 12.

The short replay checks the displayed deterministic banks, including availability of distinct shifts. It needs no optimization software, and does not trust any optimizer's negative result.

```js
const banks={"1":[[1,13],[2,13],[0,13]],"2":[[3,9],[2,4],[0,7],[4,13],[2,7]],"3":[[2,11],[4,12],[1,12],[1,9],[2,13],[0,5],[1,10]],"4":[[2,13],[3,3],[0,3],[0,12],[3,5],[4,10],[1,15],[3,7],[1,6]],"5":[[2,7],[3,10],[0,3],[2,11],[4,7],[0,6],[4,11],[1,3],[3,3],[2,6],[3,9]],"6":[[0,11],[2,3],[2,6],[4,3],[0,14],[4,3],[1,11],[4,12],[2,7],[2,3],[3,8],[0,7],[1,12]],"7":[[0,11],[4,5],[3,11],[2,3],[0,12],[0,5],[2,7],[2,12],[0,6],[4,3],[4,11],[4,12],[1,3],[3,12],[1,13]],"8":[[4,9],[3,11],[3,10],[0,9],[2,10],[1,13],[3,6],[1,6],[2,7],[3,14],[0,12],[2,12],[1,14],[0,6],[4,10],[4,3],[4,14]],"9":[[4,7],[0,13],[2,7],[2,5],[3,5],[2,12],[0,3],[2,10],[3,5],[1,10],[3,10],[2,9],[0,7],[0,14],[3,6],[1,11],[4,10],[1,7],[2,11],[1,5]],"10":[[4,7],[0,13],[2,7],[2,5],[3,5],[2,12],[0,3],[2,10],[3,5],[1,10],[3,10],[2,9],[0,7],[0,14],[3,6],[1,11],[4,10],[1,7],[2,11],[1,5],[3,3]],"11":[[0,3],[0,6],[0,12],[0,24],[0,17],[1,3],[1,6],[1,12],[1,24],[1,17],[2,3],[2,6],[2,12],[2,24],[2,17],[3,3],[3,6],[3,12],[3,24],[3,17],[4,3],[4,6],[4,12],[4,24]],"12":[[0,3],[0,6],[0,12],[0,24],[0,17],[1,3],[1,6],[1,12],[1,24],[1,17],[2,3],[2,6],[2,12],[2,24],[2,17],[3,3],[3,6],[3,12],[3,24],[3,17],[4,3],[4,6],[4,12],[4,24],[4,17]]};
const mod=(x,m)=>(x%m+m)%m;
for (let d=1;d<=12;d++) {
 const A=banks[d], D=Array(25).fill(0), used=new Set();
 for (const [c,mask] of A) {
  const row=[199,601].flatMap(p=>Array.from({length:25},(_,i)=>[p,i]))
   .find(([p,a])=>mod((p===199?3:15)-2*a,5)===c&&!used.has(p+":"+a));
  if(!row)throw Error("cannot assign distinct physical shifts");
  used.add(row.join(":"));
  const [p,a]=row;
  // Lookup even board phase z mod 25, then read the mask at (z-a) mod 5.
  for(let x=0;x<5;x++)for(let y=0;y<5;y++)
   D[5*x+y]+=((mask>>x)^(mask>>mod(c-y,5)))&1;
 }
 if(Math.min(...D)!==d||A.length!==2*d+1+Number(d===9||d===11))throw Error("wrong bank "+d);
}

```

Compare [the residue reply repair](https://github.com/eliottcassidy2000/math/blob/71da48626870ebb9898dd7c3dd52b38c6024b887/research/collatz-pell-one-bit-repair-of-two-reflected-37643-relays.md), where the first observation is not binary, and [the noisy-observation atlas](./README.md). The proofs here preserve the actual square joins but concern a readout budget, not first descent.

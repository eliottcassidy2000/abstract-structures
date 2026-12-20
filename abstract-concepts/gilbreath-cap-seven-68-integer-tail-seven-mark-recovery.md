# Seven fixed gap marks recover what the integer Rule 90 tail loses

All 3,904 admissible 68-gap words for {2,6,10,14} enter the [exact integer Rule 90 regime at depth four](https://github.com/eliottcassidy2000/abstract-structures/blob/19bda15ea27e6102f3a4a6203cc81f50e1f1cad3). Use the six [forced start classes](https://github.com/eliottcassidy2000/abstract-structures/blob/fbc9d68ba1f5a9386cc330a4b9fb86787f6f42c6/abstract-concepts/gilbreath-cap-seven-68-six-forced-start-phases.md). Suppose the class and the full integer depth-four row are known. Exactly **seven** further named gap reads suffice if their positions must be the same in every phase. There are **16 optimal fixed panels**. If the panel may depend on the known phase, the exact budgets are 2 or 3.

## Exact future equivalence and the hidden switches

For each normalized input a_i=(h_i−1)/2 write b_i=a_i mod 2. Its depth-four row, after scaling, is b_i XOR b_(i+4). Thus two tapes have the same row iff their binary difference is 4-periodic. In each phase there are four consecutive positions fixed across its input bit tapes, so in that phase the difference must be zero. This gives an exact equivalence: **the full future integer tail forgets precisely the high half-gap information not in the b tape**. It is stronger than observing a clipped parity row.

The adjacent-swap catalog contains 5,152 swaps of half gaps 3 and 5 and 3,520 of half gaps 3 and 7. The former change the b tape, while the latter are invisible to the entire integer tail. Some fibers join distinct switch-graph components as well, because one endpoint gap can change the span without changing b. The [nine-switch core and two endpoint bits](https://github.com/eliottcassidy2000/math/blob/94c7865a67aedcd4d0ac80bd856a7926c11162f1/research/weil-gilbreath-cap-seven-68-core-switch-pairs-and-clauses.md) make the fiber counts transparent: the two width-eight physical switches move by four half-gap units, hence leave b unchanged. Width-four switches move by two and toggle the two adjacent b bits. Distinct seam toggles are independent in a line, and the endpoint gap 3 versus 7 is invisible while 3 versus 5 is visible.

Each table entry counts fibers by number of whole words. The representatives are actual start residues modulo 223,092,870. The read positions are zero-based indices in the 68-gap word; each bracket means read at least one of the indicated positions.

| Start residues | Fiber histogram (size: number) | Necessary and sufficient read constraints |
| --- | --- | --- |
| 35,612,363 or 35,612,371 | 2:32; 4:192 | {13,14}, {22,23} |
| 84,228,701 | 2:96; 3:32 | {12,13}, {60,61} |
| 138,863,537 | 2:96; 3:32 | {6,7}, {54,55} |
| 187,479,907 or 187,479,911 | 4:16; 8:96 | {44,45}, {53,54}, {67} |

There are 928 phase-tagged depth-four receipts in all. In each phase and each fixed span, the short chambers have 96 fibers of size four and 16 of size two: the first short clause removes one hidden setting, leaving two possibilities for the other hidden bit among 16 visible tapes; the second clause is on visible bits and excludes another 16 visible tapes entirely. The long chambers have 32 three-word fibers, distinguished by one extra admissible hidden setting, and 96 two-word fibers. In the reflected short phases the free last-gap bit is invisible and doubles each short fiber.

## Why seven is sharp, and exactly 16 panels

For a fixed receipt, compare every pair of tapes and keep the gap-index support of their difference. A read set separates the fiber iff it hits every such support. The inclusion-minimal supports in each phase are exactly the brackets in the table, verified by the small replay below. In the union, {12,13} and {13,14} can be hit together only at 13; {53,54} and {54,55} can be hit together only at 54. The remaining five groups are disjoint from these and each other. Thus every minimum panel reads **13, 54, 67** plus one index from each of **{6,7}, {22,23}, {44,45}, {60,61}**. This gives 7 reads and 2⁴=16 panels. For the phase-specific budgets even adaptive querying cannot improve: the largest fiber has 4 or 8 tapes, and once the binary row is known a gap read has at most two values inside that fiber (the low bit is already fixed).

## Replay on the published word catalog

Use the word list from the [named cap-seven backtracker](https://github.com/eliottcassidy2000/math/blob/29ddac402e4a8fb8f15823c0e5986ccb5a396beb/research/gilbreath-cap7-no-67-run-through-223e18.md), changing both target depth constants from 67 to 68 (the endpoint condition is then `b>=67`). Its `words` contain `start` in half-residue coordinates and a list `p` of cumulative half gaps.

```js
const phases={};
for(const {start,p} of words){
 const h=p.slice(1).map((x,j)=>x-p[j]), b=h.map(x=>(x-1)/2&1);
 const d=b.slice(4).map((x,i)=>x^b[i]).join('');
 const M=phases[2*start+1]??=new Map();
 if(!M.has(d))M.set(d,[]);M.get(d).push(h);
}
const want={
 35612363:"13,14|22,23",35612371:"13,14|22,23",
 84228701:"12,13|60,61",138863537:"6,7|54,55",
 187479907:"44,45|53,54|67",187479911:"44,45|53,54|67"
};
let receipts=0;
for(const [phase,M] of Object.entries(phases)){
 receipts+=M.size;
 const F=new Set();
 for(const L of M.values())for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){
  let x=0n;for(let k=0;k<68;k++)if(L[i][k]!==L[j][k])x|=1n<<BigInt(k);
  F.add(x);
 }
 const W=[...F], min=W.filter(x=>!W.some(y=>y!==x&&(x&y)===y)),
 label=min.map(x=>Array.from({length:68},(_,i)=>i).filter(i=>x>>BigInt(i)&1n).join(","));
 const order=(a,b)=>parseInt(a)-parseInt(b);
 if(label.sort(order).join("|")!==want[phase])throw Error("phase "+phase);
}
if(receipts!==928)throw Error("total receipts");
```

The [named bridge erasure model](https://github.com/eliottcassidy2000/math/blob/5319e8950e7b0be6469996bea07daed1ea9efdd5/research/heraclitus-gold32-bridge-erasure-hamming-face-law.md) is a useful comparison: the overlapping test constraints save fixed bits only where a common *named* address is retained. Here that gives the overlap at 13 and 54. No admissible 68-gap tape is claimed to occur on actual primes.

## If e side reports can be wrong

A report now means one value of one named original gap; rereads are allowed. The phase and full integer depth-four row are trusted. A **universal fixed panel** correcting e errors costs exactly **7(2e+1)**. A fixed panel chosen once the phase is known costs k(2e+1), where k=2 or 3 as in the table. The optimal adaptive worst-case budget within that phase is instead
```
k(e+1)+e.
```
In particular one wrong report costs 21 reads in a universal fixed panel, but at most 7 with adaptation. To avoid a possible ambiguity, universal fixed means the same gap addresses and multiplicities for every phase and receipt; the decoder nevertheless knows both.

For the fixed claims, every minimal conflict support in the table must receive total multiplicity at least 2e+1, and that is sufficient for the corresponding Hamming error balls to be disjoint. The overlapping paths of two constraints through 13 and 54 each have cheapest total 2e+1 at their common center. All of the other constraints are independent. Repeating an optimal noiseless bank 2e+1 times realizes the bounds.

For the adaptive claim, within one receipt each informative gap address reads just one marked hidden switch (or the hidden last-gap bit), possibly with its labels exchanged. These switches have the disjoint supports in the phase table. Read each of the k chosen symbols e+1 times. Unanimous reports are already certified. For a nonunanimous symbol keep reading it until one value has e+1 votes, which must be the truth. Its additional reads are no more than its total wrong reports; globally this costs at most e additions. The lower bound uses a receipt containing a central word and a word differing from it in just one marked bit for each of the k bits. Short phases have a full four- or eight-word fiber; in each long phase the three-word fiber has that central word too. On the transcript of truthful-looking central replies each marked bit must receive e+1 reads before termination. Immediately before the last bit reaches that count, it has received e central replies. Now give the opposite value for up to e reads of that same bit, continuing central replies elsewhere. The central word and its one-bit neighbor are both still possible until a further read. This forces k(e+1)+e in the worst case. The result is error correction on named admissible tapes, not evidence for prime adjacency.

# Exact fixed binary payload for a noisy odd-cycle repair

The [199/601 branch repair](https://github.com/eliottcassidy2000/math/blob/5ec9ae4a0b6652cbabf0351fa6d6b5767532a7eb/research/collatz-pell-fixed-trits-for-blind-branch-and-one-wrong-read.md) gives a 25-cycle as follows. The decoder trusts the full first read at 199. The second observer sees the raw 601 label but not the first answer. Two 601 labels are adjacent when they occur as the two possibilities for one first answer. This second observer must encode a fixed-length binary payload; individual payload bits can have t adversarial errors and s flagged erasures. Put d=2t+s+1.

**For an odd cycle of length q, the sharp length is**
```
n = ceil(q d/(q−1)) = d + ceil(d/(q−1)).
```
In particular, after the trusted 199 answer, **four transmitted bits** from the 601 observer correct one payload-bit error. This is a payload-bit problem, not the problem where the entire second report can be false. It does not require different codewords at nonadjacent vertices.

## Proof: count where each bit fails to flip

The codewords at the two endpoints of each edge must have Hamming distance at least d; the standard adversarial-error/erasure criterion is necessary and sufficient on that one edge. On an odd cycle, each coordinate flips an even number of times around the loop, hence fails to flip on at least one edge. Counting all omitted flips gives at least n. Since each edge can omit at most n−d, this proves q(n−d)≥n.

For equality at the stated bound, assign every coordinate one omitted edge, balancing assignments over all q edges. Choose its bit at a root vertex and toggle it on all edges except its assigned edge. The q−1 toggles are even, so every coordinate closes. Every edge omits at most ceil(n/q) coordinates; q(n−d)≥n guarantees ceil(n/q)≤n−d, as required. Thus the bound holds for every d, not only the binary 3-color case.

Even cycles and paths instead cost exactly d (use d copies of the bipartition bit). A disjoint union of paths and cycles costs the maximum over its components; if there are odd cycles, the shortest one wins. For the [composite CRT reflection ambiguity](https://github.com/eliottcassidy2000/abstract-structures/blob/81f5e0a5d63d5b61dd44bd5d2f56e97ca3905a1b/abstract-concepts/two-reflections-compressed-repair-odd-cycle-obstruction.md), this explains how the odd cycle length, not merely the three-symbol obstruction, prices the error tolerance. If the second observer were told the first answer, it could instead use d repetitions of the edge's disambiguating bit; the extra length prices the lack of that answer.

### Replay

```js
for(const q of [3,5,7,25,27])for(let d=1;d<=100;d++){
  const n=Math.ceil(q*d/(q-1)), C=Array.from({length:q},()=>Array(n).fill(0));
  for(let x=1;x<q;x++)for(let i=0;i<n;i++)C[x][i]=C[x-1][i]^Number(i%q!==x-1);
  for(let x=0;x<q;x++)if(C[x].reduce((s,b,i)=>s+Number(b!==C[(x+1)%q][i]),0)<d)throw Error("distance");
  if(q*(n-1-d)>=n-1)throw Error("lower bound arithmetic");
}
```

The [earlier shifted whole-report fault budget](https://github.com/eliottcassidy2000/math/blob/17bc6a7b0c2197c36af58fbe0b1df8ba4c7ecd7a/research/collatz-folded-pell-reads-sharp-adversarial-error-and-erasure-budget.md) uses distance between different query reports; here the coordinates are bits in a single compressed reply. The same omitted-cut identity works on any finite odd cycle and is independent of the Pell realization.

## Three folded reports can force a triangle instead

For the [three folded reports followed by a ternary last report](https://github.com/eliottcassidy2000/math/blob/28e2f5fb94153ae3b81d27a2e855a965f5bdedab/research/collatz-pell-three-folded-relays-ternary-last-report-one-lie.md), keep the fixed-branch model and allow one wrong whole reply among the first three. **Independently**, let the final packet have t bad bits and s flagged erasures. On the coarse cells where all three reflections are active, the fixed final packet has exact length
```
ceil(3(2t+s+1)/2).
```
For instance, five last-packet bits handle one error inside that packet while still tolerating one of the first three replies being wrong.

Two exponent digits with equal values at one folded read have read distance two across the first three coordinates. They can therefore both fit a common transcript with one lie; the final payload must distance-separate their pair. All other distinct digits already have distance three in the first three reads and cannot occur jointly as candidates. The resulting required-edge graph is precisely the union of the three reflection matchings, with centers a,b,c. It contains the triangle with vertices (a+b−c)/2, (a+c−b)/2, (b+c−a)/2. Each bit differs along at most two edges of that triangle, so length at least ceil(3d/2) is forced, where d=2t+s+1. The linked source supplies a 3-coloring of the graph. Assign the three colors words by declaring each bit to mark exactly one of the three colors, assigning bits as evenly as possible. Each pair of colors differs at n−ceil(n/3)≥d bits, giving the upper bound. The lower bound concerns a fixed packet; it is also valid for feedback that can choose the packet after the first three replies, since the transcript that reports the three edges of the triangle leaves all three vertices possible with one lie each.

[A concurrent calculation](https://github.com/eliottcassidy2000/math/blob/b8882ea668edc906fc01a288f241b6aaf1b4eb64/research/collatz-pell-optimal-faulty-binary-packets-on-reflection-paths-and-cycles.md) independently derives the 25-cycle formula and treats a different first-read model for the 225859/752861 pair. The three-full-report model above charges the first error separately from bit errors inside the last packet.

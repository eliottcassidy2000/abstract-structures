# Square-sum and graceful filters on the four-vertex metagraph fiber

Fix the spine 0→1→2→3. Its three chord bits have eight possibilities. Under unrooting the transitive tournament and the two opposite source/sink extensions of a directed triangle each give one tiling. The triangle extensions each have three directed Hamilton paths, all equivalent under rotating the triangle. The strong class S is rigid (the outdegree-two pair and outdegree-one pair each have an internal arc), so its five Hamilton paths give five distinct tilings. This is H/|Aut|, not H or the degree in the graph of tile complements.

Write S as the transitive board with just 3→0 reversed. Its five directed spanning paths, in order, are
    0123, 1230, 1302, 2301, 3012.
The first, second, fourth, fifth are the four cuts in the directed cycle 01230. The middle path is the only escape through the two remaining chords (13 and 02), linked by 30. To see exhaustiveness, a path using 02 forces 13 as its only possible completion, giving 1302; using 13 forces the same. Otherwise it stays on the cycle. Single undirected edge exchange makes the four cuts a complete graph K4 and isolates 1302. At exchange radius two the other three cut paths attach to it; its edge set is disjoint from 0123. This is a different graph on the same five tilings from the metagraph complement lines.

## Exact arithmetic joint read

Assign four distinct positive integers to the vertices. Keep a path when each adjacent sum is a square (original numbers), and when the three absolute differences of their ranks are 1,2,3 (compressed numbers). These tests act on the same path, not on two separately selected paths.

- Square-sum compatibility alone has **exactly eleven possible five-bit signatures**. A proof is to run the Boolean AND test over the 64 potential-edge masks, giving
  00000, 10000, 01000, 00100, 00010, 00001, 11011, 01100, 00110, 00101, 11111.
  Every pattern is attainable by square sums. Permute the numbers (6,3,1,8) for the empty pattern and all singleton patterns. The cycle pattern 11011 uses (1,3,46,35). The three two-path patterns use (22,118,3,78), (3,22,118,78), (3,78,22,118), respectively. The all-five pattern uses Euler's four-number example (18530,38114,45986,65570), whose six sums are squares; see [the Euler source pointer and explicit sums](https://oeis.org/A229076).
- Graceful compatibility alone, over all 24 rank orders, is 00000 twelve times, and each of 10010, 01001, 00100 four times. For example, the two-element fibers consist of complementary cuts of the four-cycle. They have the same endpoint-distance, and cutting out the equally long old edge is exactly the [archived double-end splice](https://github.com/eliottcassidy2000/math/blob/0f7d0c14a6d8e067d75edef5e9cad3ef6a4546f2/05-knowledge/results/graceful_square_exchange_20261019.md#22-a-universal-double-end-splice-proved). The chordal path is the only direction-compatible member in its graceful singleton.
- A common set of four numbers suffices to **select any one** of the five tilings by the joint read: use {3,12,13,22}. Their square graph is the single path 12–13–3–22, with sum squares 25,16,25. The rank word is 1,2,0,3, with differences 1,2,3. Put these four labels in that order along whichever of the five directed paths you want; no other path can pass the square test. The height 22 is minimal for such a simultaneous square-and-graceful path on *any* four labels. Exact height check below. In contrast, the square-only singleton can already be encoded at height 8. An important scope point: sums need only be squares, not distinct squares.
- The largest joint fiber has size two: it cannot exceed the graceful cap, and the Euler four-number example makes every path square-compatible, so either size-two graceful signature works. In particular two independent readers, one of which sees four cycle cuts, need not have any common witness: (1,3,46,35) gives 11011 versus 00100.

## Recursive construction

Take ordered joins of independent strong four-blocks (all comparisons go from an earlier block to a later block). The strong components are intrinsically the named-in-order blocks, and every Hamilton path visits each in one contiguous run. This gives a fiber of 5^k tilings and an exact product of the *local* joint signatures. Keeping the local label and rank registers independent, one can pin any one of the 5^k words at the constant local height 22. That is not yet a global graceful or square-sum label bank: connector sums and unused long differences have not been paid. For those next obligations retain the actual endpoint labels and unused difference set, not just the surviving path count.

## Height replay
```js
const Q=x=>Number.isInteger(Math.sqrt(x));
const hits=[];
for(let a=1;a<=22;a++)for(let b=1;b<=22;b++)for(let c=1;c<=22;c++)for(let d=1;d<=22;d++){
 const p=[a,b,c,d]; if(a>=d||new Set(p).size<4||p.slice(1).some((x,i)=>!Q(x+p[i])))continue;
 const r=p.map(x=>p.filter(y=>y<x).length);
 if(r.slice(1).map((x,i)=>Math.abs(x-r[i])).sort().join()==='1,2,3')hits.push(p.join());
}
if(hits.join(';')!=='12,13,3,22')throw Error(hits);
```

## Full-fiber height and recursive prefix counts

The all-five signature has sharp height **3362**: the four labels (2,359,482,3362) form a square-sum K4. The six sums are 19², 22², 58², 29², 61², 62². A bounded common-neighbor sweep excludes all smaller heights. This is a different threshold from 22 for one jointly selected path. Marked prefix deletion also splits the strong fiber **2 transitive : 3 cyclic**, although its ordinary deletion deck is 2:2. See the [proof and replay](../../abstract-concepts/tournament-four-tiling-fibers-square-sum-graceful.md).


**Continuation.** [Guarded forests and one global spine](guarded-forest-and-global-spine.md) give a single induced forest label bank with the common elliptic guard on every original triple, including all connectors in ordered joins.

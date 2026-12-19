# Two ternary markings recover a labeled tournament from triangle reads

The [shifted forest law](https://github.com/eliottcassidy2000/math/blob/7d68470879e4b55c32157af0ac46eed2ef3d0325/research/shifted-residue-forest-law-directed-triangle.md) keeps independence on every forest while letting a named triangle detect orientation. The [one-marking quadrilateral recovery](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c31ffe08be8141811145a6b51631dd2b921f5995/research/riemann-shifted-tournament-residue-triangle-four-cycle-complete-gauge.md) instead changes the cycle length. Here keep triangle reads only and vary the global marking. This is a different, finite reconstruction result, not a comparison of measured shtuka objects. It also sharpens the marked-versus-aggregate distinction from the [chorded-cap tournament card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/chorded-cap-determinant-occupancy-triangle-balance.md).

**Theorem.** For every n≥5, exactly **two** nonzero ternary gain assignments suffice to recover any labeled n-vertex tournament up to common reversal from its named balanced-triangle bits. They are fixed before seeing the tournament. There is a subcollection of only `binom(n,2)−1` triangle locations that suffices in the two assignments. For n=3 and 4, exactly three assignments are necessary and sufficient.

A gain assignment puts +1 or −1 on every directed edge. A triangle is balanced when the signed sum of its gains around a traversal is zero in F3; this is exactly the event that its three edge constraints have nonzero joint probability. The two markings are all +1 and the result of changing the sign on a fixed edge-color class of the complete graph. Negating all arc directions negates every cycle sum, so common reversal cannot be detected.

## How two readouts recover all edges

Write the three traversal signs of a triangle as s_i=±1 in the first marking. Its first read is positive exactly when all three signs agree. In a two-colored triangle, changing the marked color changes either the minority edge alone or both majority edges, up to common negation. Consequently:

- The two readouts have at least one positive exactly when the **two majority edge signs agree** along the traversal.
- The identity of the positive read, when there is one, also determines the minority edge's sign relative to the pair.

For each of the two colors, form a comparison graph whose vertices are the edges of that color. Join edges when they meet and the closing triangle edge is the other color. The two readouts give the exact relative orientation of each such pair, translated to the convention of arrows directed out of their common vertex (the traversal signs agree exactly when one arrow enters and the other leaves). If both comparison graphs are connected, they determine the directions on each color up to a separate common reversal. One positive read ties these reversals together.

We choose colors that force such a positive. If a comparison cycle is formed by the consecutive edges of an **odd induced cycle of the color graph**, all negative reads would mean that at each vertex both incident cycle arrows enter or both leave. Sources and sinks would have to alternate around an odd cycle. Thus it is enough to take a spanning tree in each comparison graph, with one tree containing all but one edge of this odd cycle, then keep the omitted comparison too. This uses exactly `binom(n,2)−1` triangle locations.

## The two colors for every n≥5

For odd n use the perimeter cycle as the first color. For even n≥6 add the chord 02 to the perimeter cycle. Its comparison graph is connected: the old cycle comparisons form a cycle in the odd case and a path after adding the chord (only the comparison at vertex 1 is lost); the chord joins the path through an edge at vertex 0 or 2. The odd induced cycle is the whole perimeter for odd n, and the cycle skipping vertex 1 for even n.

For the other color without the chord, an edge is an unordered pair of nonadjacent perimeter vertices. A comparison moves either endpoint one perimeter step without making the pair adjacent or equal. Every pair can reach a pair at distance two by shrinking one of its arcs. Distance-two pairs can themselves shift by moving one endpoint at a time, through a distance-three pair. This connects their comparison graph for all n≥5. Adding chord 02 deletes just the distance-two pair {0,2} from that graph, and can add comparison edges. The remaining distance-two pairs are still connected via the same intermediates. For any pair not at distance two, the two ways to shrink an arc, keeping the first or last endpoint, give distinct destination distance-two pairs, so at least one avoids the deletion. Thus the other color still connects.

## Sharpness and small orders

One marking can never do it: choose an edge ij, and for each third vertex choose the other two traversal signs to be opposite. Independent choices across the third vertices make every triangle containing ij unbalanced whichever way ij points. Reversing just ij is then invisible, but it is not common reversal.

For n=3 there are four reversal classes and each marking chooses exactly one; two markings leave two indistinguishable. At n=4 the finite exhaustion below finds at most 31 of the 32 class signatures with two markings. In checking that bound the first marking may be taken all positive by changing the candidate orientations; the second may be taken up to common negation. Three markings suffice at n=3 and n=4: color each edge ij by i XOR j with the vertices indexed 0 through n−1. Each triangle uses three distinct labels in F2². Use the all-positive marking and the two coordinate sign changes. The three marked tests in each triangle detect three distinct reversal classes and the all-negative answer detects the fourth. Then use all named triangles to compare orientations on any pair of incident edges.

In particular this readout determines the directed Hamiltonian-path count, because reversal bijects each such path with its reverse; it does not prove a divisibility statement about that count.

## Replay

```js
function verify(n,mark){const E=[],T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);const id=(i,j)=>E.findIndex(([a,b])=>a===i&&b===j);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)T.push([id(i,j),id(j,k),id(i,k)]);const S=new Set;for(let x=0;x<(1<<(E.length-1));x++){const v=[];for(const h of mark)for(const [i,j,k] of T){const r=x^h;v.push(((r>>i&1)===(r>>j&1))&&((r>>i&1)!==(r>>k&1))?1:0);}S.add(v.join(""));}return S.size;}
for(const n of [3,4]){
 const N=n*(n-1)/2;let best=0;
 for(let h=0;h<(1<<(N-1));h++)best=Math.max(best,verify(n,[0,h]));
 if(best!==(n===3?3:31))throw Error("small-order lower bound");
}
if(verify(4,[0,45,30])!==32||verify(5,[0,665])!==512||
   verify(6,[0,21043])!==16384)throw Error("reconstruction");
```

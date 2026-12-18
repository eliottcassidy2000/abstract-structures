# Every noncrossing simple graph occurs as a projected split-Witt forest factor

The [graphic Witt factor](https://github.com/eliottcassidy2000/math/blob/83e8d0d23d3a3e9aeafce7fd9994f8dafe110a14/research/frobenius-witt-graphic-forest-factor-uniform-euler-upper.md) turns an integral clade interval into the chord between its two boundaries. Here is a converse for simple graphs, with a sharp leaf count for a connected graph. It concerns the projected local lattice count, not arbitrary cross-prime gluing.

Fix a simple graph G with a noncrossing chord drawing on cyclically ordered labels 0,…,n−1. Assign a positive integer length l_e to each edge. Then there is an integral split bank on g=3n named leaves, over every p-adic field with residue size q≥3n, whose nonloop projected clade graph is exactly G plus isolated boundary vertices, with exactly the prescribed edge lengths. For connected G with n≥2 a realization cannot use fewer than 3n leaves.

## Construct and recover

Cut the boundary cycle immediately before label 0 and place vertex i at boundary 3i. For each edge ij with i<j, prescribe the clade of leaves in the half-open interval [3i,3j). No two of these intervals partially overlap: an overlap without containment would require the strict alternation i<k<j<l or k<i<l<j, which would cross the chords. Intervals sharing an endpoint are disjoint or nested. Thus the intervals form a laminar family of proper clades, each with size divisible by three. Complete it to a rooted tree by adjoining the entire bank and all singleton leaves. Put the root at common-prefix depth zero. Give each proper internal clade depth equal to its parent's depth plus l_e. Assign different next residue digits to the children of each node, filling any unused intermediate positions with zero. At each branching there are at most 3n children. Integral representatives from the finite marked digit paths realize exactly the specified depths; no extra nonsingleton clade is created by the constant padding. Cyclic differences take each prescribed indicator to e_(3i)−e_(3j). The root indicator maps to zero.

Conversely, in any such bank g is a multiple of three, and each nonloop chord from a size-divisible-by-three clade joins equal residues mod three on the cyclic boundary. All n vertices of a connected factor must lie in a single residue class, which has only g/3 vertices. Thus g≥3n and the construction is optimal in leaf count. This is a named realization: it preserves which edges are incident, not just the final polynomial.

## First coupled cycles

Take G with edges 01,12,23,03,02. Its two triangles share edge 02. The minimum bank has twelve leaves; the clades can be [0,3), [3,6), [6,9), [0,9), and [0,6). With all five lengths equal to c, the forest polynomial is
```
1 + 5c + 10c² + 8c³.
```
Every pair is acyclic. Of ten triples, exactly the two actual triangles are forbidden; four edges cannot be independent on four connected vertices. So the projected depth factor need not be a product of separate cycle factors. For this diamond with unit lengths, over Q_13 one can realize the five nonsingleton depths using the following base-13 digit vectors, least significant digit first:
```
(0,0,0,j), (0,0,1,j), (0,1,j), (1+j),    j=0,1,2.
```
Their hierarchy has [0,9) at depth 1, [0,6) and [6,9) at depth 2, and [0,3), [3,6) at depth 3. Enumeration gives 24 forests at c=1.

Consequently, even though the shared-depth projection makes the local geometry outerplanar, every ordinary noncrossing named incidence pattern is available in a local bank. There is no assertion that unrelated local banks admit a common arithmetic shtuka, or that their Euler factors prove a Diophantine height inequality.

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

## Least residue branching for this fixed clade placement

If extra clades of size *not* divisible by three are allowed, one can say exactly which residue sizes realize the same named graphic factor. Adjoin the root to the required intervals as before. At each required node C let b_C be the number of its maximal proper required children and let r_C be the number of leaves in C not covered by these children. Then the necessary and sufficient branching condition is
```
q ≥ max(2, max_{C : r_C=0} b_C).
``
It is for the chosen interval placement, not an optimization over all drawings of the graph. It preserves the specified lengths of the graphic edges, not the total exponential charge.

If r_C=0, any inserted intermediate node immediately under C that groups two or more required children would have size divisible by three and create an unwanted named chord. The required children must therefore branch directly at C. In contrast, whenever r_C>0 it is a multiple of three. Split C into one new group containing all required children and one leftover leaf, and the residual r_C−1 singleton leaves. The first group has size 1 mod 3; within it successively attach the required children to the distinguished leaf in a binary chain, always retaining size 1 mod 3. The group of r_C−1 ordinary leaves can also be split into a binary tree with no size-divisible-by-three internal node: a size 1 mod 3 above one splits as 2+(n−2), and a size 2 mod 3 above one splits as 1+(n−1). Induct down to singletons. Any trivial leaf/group is treated as itself. All new proper internal groups have size 1 or 2 mod 3, so they do not change the projected graph. Give them arbitrary positive lengths and append the prescribed length to each original clade at its *actual* parent. The same digit construction now works whenever q meets the displayed condition.

In particular the 12-leaf diamond works already over Q_2: its required nodes that are full have exactly two children. The two padding clades at the root have sizes ten and two. The polynomial stays 1+5c+10c²+8c³, although the full normalized Euler factor also charges the padding.

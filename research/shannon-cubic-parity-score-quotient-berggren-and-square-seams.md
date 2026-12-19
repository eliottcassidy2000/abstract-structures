# Cubic parity: score quotient, Berggren branch depth, and literal square seams

The cubic odd/even expressions here name coordinate sets, not equations in the imaginary unit. Read oee as the parity vector 100 and take it as the marked site. The three permitted sets from the prompt are exactly these affine cosets in (Z/2)^3, interpreting the third rhombic expression as eeo:
```
cube:                     100
rhombic dodecahedron:     100 111 010 001
truncated octahedron:    100 011
```
After translating by 100 their subspaces are {0}, H={000,011,101,110}, and L={000,111}. The inverse images in Z³ are simple cubic 2Z³, face-centered cubic (even coordinate sum), and body-centered cubic (all three coordinates have the same parity). Their respective Voronoi cells are exactly the named solids; see [Lucarini's crystal tessellation calculation](https://arxiv.org/pdf/0805.2705#page=6). The cosets pick out lattice sites, not translations that preserve one bounded cell.

## The direct sum is the actual four-tournament converse quotient

On four labelled vertices let b be the vector of score parities. It lies in the even subspace of (Z/2)^4, since the scores sum to 6. Drop a marked fourth coordinate; the fourth bit is determined by the other three. Reversing one arc toggles its two endpoint bits, and all these toggles span the even subspace. Thus the 64 labelled tournaments split into eight equal parity fibers of size eight. Converse adds 1111 in four coordinates (every score is replaced by 3−d), hence adds 111 in the three-coordinate description. This is precisely L. Choosing the representative of each class whose marked bit is zero recovers H. There is a literal 3+1:
* 000∈H represents the all-even/all-odd scores, exactly the three-cycle with a source or sink.
* The three nonzero representatives are the three unordered 2+2 partitions of the four score positions, equivalently the three perfect matchings of K₄. Each fiber in the converse quotient contains eight transitive tournaments and eight strongly connected tournaments.

For the last assertion the zero class has 16 tournaments (four choices of exceptional vertex, two orientations of the 3-cycle, two roles). Every other tournament is transitive or strong: the only other non-strong partitions with a nontrivial strong component would require a three-cycle. There are 24 transitive labels and 24 strong labels, and S₄ permutes the three nonzero classes transitively. The [archived score-polyhedra calculation](https://github.com/eliottcassidy2000/math/blob/393e3f4f4121556059e74e408ced9e92c11b9eb7/05-knowledge/results/camion_busch_gaps_polyhedra_collatz_20261002.md) describes the finer score orbits: cube (source/sink), octahedron (strong), truncated octahedron (transitive). Those convex hulls are different objects from the Voronoi description, although the FCC root lattice appears in both.

Deleting one of five labels now gives this three-matching register on each remaining K₄. The five marked deletions produce fifteen marked matchings, bijective with edges of Petersen: its vertices are two-subsets of the five labels, with disjointness as adjacency. The unused label records the deleted point. The face split is also literal: the [-1,1]^3 integer box has 27 points in shells of norm squared 0,1,2,3 with counts 1,6,12,8. Its FCC slice keeps the 12 cuboctahedral nearest neighbors; BCC keeps the 8 cube corners, and the simple-cubic slice only the origin. The six missing axial sites carry the remaining shell. In the plane the square net and the FCC sum-zero triangular layer are literal lattice sections; the hexagonal net is the planar Voronoi dual of the triangular layer. The [archived finite torus model](https://github.com/eliottcassidy2000/math/blob/393e3f4f4121556059e74e408ced9e92c11b9eb7/04-computation/lrc14_tiling_solid_recursion_codex.py) is a different construction, not a claim that those nets are all sections of every solid.

## The ternary tree keeps one parity class but splits at exact binary depths

Use the usual three Berggren maps on a primitive triple (a,b,c) with b the even leg:
```
A=(a−2b+2c, 2a−b+2c, 2a−2b+3c)
B=(a+2b+2c, 2a+b+2c, 2a+2b+3c)
C=(−a+2b+2c, −2a+b+2c, −2a+2b+3c).
```
All are the identity modulo two, so the whole ternary tree with fixed leg convention has one marked parity (101). Write v₂ of a vector for its minimum entry valuation. Then
```
v₂(B−A on v)=1+v₂(b),    v₂(B−C on v)=v₂(A−C on v)=1.
```
The differences are (4b,2b,4b), (2a,4a,4a), and (2a−4b,4a−2b,4a−4b). Thus C separates at modulus 4, while A and B agree through modulus 2^(1+v₂(b)) and first separate one binary digit later. The valuations v₂(b) take every value r≥2 on Euclid parameters (2^(r−1),1), so there is no uniform finite-depth parity read distinguishing all three branches. At the 3–4–5 root the late split is mod 16; at its 15–8–17 child it is mod 32. This gives an actual two-stage local distinction, not a reason that there are exactly five Fermat primes. The Petersen edge indexing above is combinatorial and does not identify the Berggren tree with a Moore graph.

## Two literal square-sum readings instead of a numerical echo

For Euclid parameters m>n, the even leg b=2mn and hypotenuse c=m²+n² give
```
b+c=(m+n)²,    c−b=(m−n)².
```
Thus every primitive triple gives a marked square-sum edge {b,c}. At each odd layer s², s≥3, there are exactly φ(s)/2 such marked edges: choose 1≤n<s/2 coprime to s, put m=s−n, and note that b strictly increases with n in this range. Conversely an edge in that layer with nonnegative square difference and these coprime parameter marks reconstructs the triple by the two square roots. A separate edge law sends a primitive triple to {a²,b²} in layer c². Both laws hit layer 25: {8,17} from 15–8–17, and {9,16} from 3–4–5. This gives a structural reason for the adjacent arrivals at 16 and 17 in the [archived 25-layer mark](https://github.com/eliottcassidy2000/math/tree/main/session211/square-sum-port-bridge). The arrival of 23 sees edges 2–23 and 13–23 (odd square 25 and even square 36). Its first edge is not of the marked primitive type in layer 25 (difference 21), and the second cannot be in an odd-layer primitive family. This is a clean distinction between raw and marked edges instead of assuming they encode the same symmetry.

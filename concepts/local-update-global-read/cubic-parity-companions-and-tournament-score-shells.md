# Cubic parity companions and the exact four-tournament 3+1 shadow

Read the cubic as a binary shift register: for coefficients (a,b,c) in F₂, the rule i³=a+bi+ci² is F(x,y,z)=(y,z,ax+by+cz). This is one precise reading of E/O, not an identification of every rule with a Euclidean isometry.

## What each cubic actually preserves

| Coefficients | Binary polynomial | Preserved four-point chart and recurrent action |
|---|---|---|
| OEE | (t+1)(t²+t+1) | x+y+z=1: 3-cycle plus fixed point |
| OOO | (t+1)³ | x+z=1: 4-cycle |
| EOE | t(t+1)² | y+z=1: collapses onto a 2-cycle |
| EEO | t²(t+1) | z=1: collapses onto one fixed point within two steps |
| EOO | t(t²+t+1) | no invariant affine hyperplane not through zero; its two-dimensional stable image is fixed zero plus a 3-cycle |

Substitution verifies each functional, and the companion characteristic polynomial shows the listed chart is unique when 1 is a root (a cyclic matrix has at most one independent left eigenvector at each eigenvalue). For EOO, the stable plane is x+y+z=0. OOO has the four successive odd-chart states (1,0,0),(0,0,1),(0,1,1),(1,1,0). EOE has recurrent rank two and EEO recurrent rank one; neither can be a bijective symmetry on a full four-point chart. This does not preclude using them as face maps or on smaller supports.

## A common rotation on all three solids, and the 16+16+16+16 result

Following the [archived four-tournament score shells](https://github.com/eliottcassidy2000/math/blob/393e3f4f4121556059e74e408ced9e92c11b9eb7/05-knowledge/results/camion_busch_gaps_polyhedra_collatz_20261002.md), for outdegrees s₁,…,s₄ write X=(s₁+s₂−3,s₁+s₃−3,s₁+s₄−3). Its three coordinates sum to 2s₁−3. In this integer chart, standard vertex models for the cube, rhombic dodecahedron, and truncated octahedron are respectively (±1,±1,±1), those cube vertices plus the six signed axial vertices of length 2, and the signed permutations of (0,1,2). Coordinate rotation (x,y,z)→(y,z,x), the integer lift of OEE, preserves each. It fixes two cube/rhombic vertices and no truncated-octahedron vertex, giving orbit profiles 1²3², 1²3⁴, and 3⁸. The paired lattice-Voronoi identification is [FCC and BCC, Cesaroni–Novaga](https://cvgmt.sns.it/media/doc/paper/6677/latticepacking.pdf#page=4); the integer coordinate lift is the operation just proved. In contrast, OOO's 4-cycle acts on a *different* affine chart. It does not preserve the tournament's sum-odd chart by substitution.

The score shells are the truncated octahedron (24 transitive labelings), the cube (16 labelings, multiplicity 2), and the signed axial unit vectors (24 labelings, multiplicity 4). The axial shell is length 1 for the scores, length 2 for the rhombic polyhedron. Modulo 2 these tournament scores land uniformly on the four odd words 111,100,010,001, with exactly 16 tournaments per word: the cube gives all 16 to 111; each one-odd word gets eight transitive and eight strong labelings. Equivalently, the six arc bits map affinely to this chart with rank two: an arc flip changes the score parity at its two endpoints, and the chart quotients out reversal of all four score parities. Its kernel is the four-dimensional union of the cycle space of K₄ and its translate by a perfect matching. This gives a literal 3+1 under the cycle on labels 2,3,4. The same number of bits does not identify these fibers with the unrooted metagraph's [tiling-incidence quotient](https://github.com/eliottcassidy2000/math/blob/c669b75052af1dff8f11109093e0efcc61fb2387/research/metagraph-tiling-fibers-and-square-sum-difference-defect.md).

## What transfers to Petersen, the ternary tree, and square-sum

In the [Kneser chart and anchored Berggren atlas](https://github.com/eliottcassidy2000/math/blob/393e3f4f4121556059e74e408ced9e92c11b9eb7/05-knowledge/results/three_to_five_duality_berggren_platonic_petersen_faces_20261208.md), distinguish a root 45 in Petersen. Its three branches are 12,13,23, and its six distance-two vertices are the crossed pairs (i,j), i∈{1,2,3}, j∈{4,5}. Their edges are K₃,₃ minus the equal-i matching, a C₆. The same 3-cycle on the three branch labels acts literally on this shell, while swapping 4,5 interchanges the two sides. Rooted C₅ instead has two branches with its distance-two shell just a single edge. This is a genuine radius-two 3→5 comparison, not an identification of the Pythagorean parent tree with a degree-two graph: the tree has degree four at internal vertices and a Moore graph with degree two is an odd cycle. The [Fermat 3→5 Rule 90 register](https://github.com/eliottcassidy2000/math/blob/393e3f4f4121556059e74e408ced9e92c11b9eb7/research/rule90-shifted-three-five-fermat-petersen-clock.md) has a separate field-theoretic mark; its determinant check does not follow from the cubic chart.

The [archived two-square reflection rule](https://github.com/eliottcassidy2000/math/blob/393e3f4f4121556059e74e408ced9e92c11b9eb7/research/first-25-square-sum-seam-and-beatty-degree-threshold.md) keeps a different mark. At sums 25 and 36 the complements of (15,16,17;23) are respectively (10,9,8;2) and (21,20,19;13). Composing the two reflections adds 11 whenever both edges exist. Thus in the lifted alternating walk on a fixed shore the source residues 4,5,6;1 modulo 11 remain distinct. The adjacent triple is a geometric motif, but 23 does not merge with it by composing these two square layers.

### Three archive draws, different mechanisms

- [Fricke cusp and two-descent](https://github.com/eliottcassidy2000/math/blob/62771af470ca06c8bd7316ed79d2084748fce50d/01-canon/theorems/THM-4760-cusp-criterion-for-fricke-twinings-of-the-leech-voa-and-the-two-descent-family.md): which conjugacy survives doubling depends on the underlying lattice, just as reducing the cubic to a four-point quotient does not preserve every Euclidean face symmetry.
- [Cubic fugacity and triangle coloring](https://github.com/eliottcassidy2000/math/blob/47632df62c399a2764ca4fb5c505238ae966a130/07-reflections/cubic-family-x6-coloring.md): two evaluations retain a coefficient lost to one scalar. Here keeping the odd word as well as its integer score shell distinguishes the 16-member fibers from an unmarked orientation count.
- [Lonely Runner value-isolation experiment](https://github.com/eliottcassidy2000/math/blob/838158ae4a3514fce7d49b31dbed4967f5ce3701/07-reflections/lrc14-spectral-gap-rigidity-1over14-isolated-kps-S133.md): one value can have many inequivalent witnesses. The 16 preimages per parity word give an exact small example; the runner gap in that source is empirical, not used here.

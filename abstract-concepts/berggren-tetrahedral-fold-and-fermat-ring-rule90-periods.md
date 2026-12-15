# Tetrahedral Berggren folds and Fermat-sized Rule 90 rings

**Scope:** exact parity, matrix periods and finite graph identities. No result on the exhaustion of Fermat primes, degree 57, or the integer Gilbreath array.

## 1. Parent and three children really do form a tetrahedral parity word

Use the Euclid column (v=(m,n)^t), with (m>n>0), coprime and of opposite parity; the triple is ((m^2-n^2,2mn,m^2+n^2)). The three Berggren children in these coordinates have columns
[
L v=(2m-n,m)^t,quad M v=(2m+n,m)^t,quad R v=(m+2n,n)^t .
]
See the [inherited arithmetic and branch conventions](https://github.com/eliottcassidy2000/math/blob/edce9d042782c1ee339fcec8bd79480e33591e1e/05-knowledge/results/ternary_berggren_20260925.md). Modulo 2 the first two children both swap the input coordinates, and the third is the identity. Thus the four *faces* of a tetrahedron can carry the parent and three children as a legal face word, coordinate by coordinate: each coordinate XORs to zero across all four faces. Equivalently, the two swapped children cancel like shared terms in a Rule 90 fold. No claimed identification of the entire spatial cellular automaton with this arithmetic tree. The [tetrahedral tournament seam](https://github.com/eliottcassidy2000/abstract-structures/blob/9076907e9c4e10626036fd69e0a641f8a21b453c/abstract-concepts/tetrahedral-tournament-xor-rule90-seam-and-tiling-recovery.md) shows how an even face word is realized by edge-reversal marks (one marked board per coordinate), without identifying the faces with directed triangles.

This is a precise sense of “weight 3 is weight 5”: if two extra terms have exactly the same marked address, they cancel over `F_2`. Unique addresses do not cancel. The cancelled Berggren children are not equal over the integers: their difference is ((2n,0)^t). At a root with (n) odd, the first lost digit is visible mod 4. Nor does the unlabeled branch count determine the marked parity rule: the legal matrices, not the number three, supply the cancellation.

### The first carry and its entire clock

Summing the three children gives (Bv), with (B=[[5,2],[2,1]]). Therefore the sum of the depth-(d) parameter columns (with multiplicities) is (B^d v) by linearity, not the sum of the Pythagorean triples themselves. This column sum modulo (2^k) has **exact period (2^{k-1})** at every starting opposite-parity pair. At the first step ((B-I)/2) reduces mod 2 to the coordinate swap. Next, ((B^2-I)/4=[[7,3],[3,1]]) reduces to the all-ones matrix, which is nonzero on either odd-even input. For (j\ge1), squaring (I+2^{j+1}E) preserves the scaled leading matrix mod 2, while increasing the valuation by one. Hence (B^{2^{k-1}}v=v) mod (2^k), and the preceding half power does not return for (k\ge2). The minimal period is a divisor of that power of two. Matrix powers checked through (j=8) for the starting column ((2,1)^t).

## 2. Same Rule 90 rule, different global circles

Let (q=2^a), (a\ge1), (N=q+1), and (S) be the cyclic shift on binary words of length (N). On the subspace of even total parity the **exact operator orders** of (R=S+S^{-1}) (fixed coordinates) and (D=1+S) (moving coordinates) are (q-1) and (q^2-1), respectively. Thus (N=3,5,17,257) give fixed periods (1,3,15,255) and moving periods (3,15,255,65535). This is order of the operator, not necessarily the least period of every tape. The constant mode is killed in a single step, and the even-total subspace is its complementary summand since (N) is odd.

Proof: diagonalize (S) over `F_(q^2)`; the even-total subspace contains exactly the eigenmodes indexed by nontrivial ((q+1))-st roots (z). They have (z^q=z^{-1}). The fixed eigenvalues (z+z^{-1}) are nonzero in `F_q`; each comes from exactly two roots (they solve the same monic quadratic), so there are (q/2) distinct eigenvalues. They cannot all lie in a proper subgroup of `F_q^*`, since even the largest proper subgroup has size at most ((q-1)/2). This gives order (q-1). On each moving eigenmode,
[
(1+z)^{q+1}=z+z^{-1},qquad (1+z)^{q-1}=z^{-1}.
]
The moving order divides (q^2-1) and is divisible by both (q-1) and (q+1) (the second identity sees a primitive root). The two numbers are coprime. As an independent check the first four sizes were verified by cyclic polynomial powering, testing on (1+x), which generates the even-total ideal; lowering the predicted order by each prime divisor failed.

Taking (a=2^r) includes all five known Fermat primes but also Fermat composites; for instance the law still applies to (N=4294967297=641\cdot6700417). This differs from genuine prime-degree tournament rigidity in [THM-4644](https://github.com/eliottcassidy2000/math/blob/edce9d042782c1ee339fcec8bd79480e33591e1e/01-canon/theorems/THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md). A check that uses only the ring clock cannot exclude a next Fermat prime.

## 3. Three geometric tests, three distinct invariants

- **Moore:** for diameter two, the step from degree 2 to 3 is (C_5\to) Petersen: orders 5 and 10, both girth 5. The ((2,1)) Moore graph is instead (C_3); odd cycles with growing diameter form the rest of the degree-2 family. The tree of triples is not a degree-2 Moore graph. A diameter-two Moore adjacency matrix satisfies (A^2+A=(d-1)I+J) by counting 2-step walks. On the even-total binary subspace (C_5) therefore has (A^2+A=I) (the nontrivial Rule 90 period three just proved), whereas Petersen has (A^2=A), an idempotent. An identical local XOR at a marked seam does not carry the Moore walk algebra. Reference: [Hoffman–Singleton](https://doi.org/10.1147/RD.45.0497).
- **Literal solid and tiling:** writing ({p,r}) for regular (p)-gons with (r) faces at each vertex, the Euclidean angle budget is (1/p+1/r=1/2): triangular ({3,6}), hexagonal ({6,3}), square ({4,4}). Strictly above this value with (p,r\ge3) gives ({3,3},{4,3},{3,4},{5,3},{3,5}), the five Platonic types. The equality case gives flatness, not another finite regular convex solid. What is literally spherical is the tetrahedral face geometry, not the cube of all 64 edge orientations; see the [archive correction](https://github.com/eliottcassidy2000/math/blob/edce9d042782c1ee339fcec8bd79480e33591e1e/07-reflections/the-five-platonic-tournaments.md).
- **Face/XOR versus topology:** for a cellulation of a closed connected orientable surface with connected dual graph, the face-XOR of edge marks has image all even face words: each non-loop dual edge toggles its endpoint faces. Two lifts differ by a cocycle; vertex switches are coboundaries. Thus on a sphere the lifts are one switching class, while on a genus-(g) surface there are (2^{2g}) switching classes for the same face word. This is a genuine transfer of the local seam to triangular, square or hexagonal cellulations with periodic identifications. Changing the angular geometry does not change this global winding count if the topology and cellulation hypothesis stay fixed.

## Three separate archive draws used as checks

1. [The Bott/Collatz marked corner](https://github.com/eliottcassidy2000/math/blob/edce9d042782c1ee339fcec8bd79480e33591e1e/05-knowledge/results/collatz_bott_marked_periodicity_20261007d.md) keeps a precision and a frame; similarly the Berggren clock is for a specified column-sum observable and does not imply an orbit return of a triple.
2. [Pell norm-one directions and Apéry capacity](https://github.com/eliottcassidy2000/math/blob/edce9d042782c1ee339fcec8bd79480e33591e1e/05-knowledge/results/pell_zeta_scale_20261011.md) warn against replacing an arithmetic point by a scalar capacity. Here the conjugation identity is on the actual roots (z), and the exact clock follows from their two-to-one trace, not numerical agreement.
3. [The older Apéry residue lift](https://github.com/eliottcassidy2000/math/blob/edce9d042782c1ee339fcec8bd79480e33591e1e/05-knowledge/results/session152_sequences_20261103/number_theory/NOTE.md) distinguishes knowing all residue classes from knowing their first true representative. Likewise the mod-2 fold gives no integer child equality; the leading displacement (2n) or the full marked matrix is extra information.

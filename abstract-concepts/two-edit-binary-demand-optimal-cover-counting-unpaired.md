# Count optimal covers at binary demand, even with unpaired two-edit tests

The [paired-swap cover-fiber theorem](https://github.com/eliottcassidy2000/math/blob/a1504a3c85c129ad795776cf5870e3fd5aa8aafa/research/paired-two-edit-binary-demand-exact-cover-counting.md) normalizes connected components. One-sided comparisons can have unbounded range within a component, so that normalization does not apply here. Instead grade the whole pointed cone by its exact fractional defect. The [polynomial bound on primitive ray levels](https://github.com/eliottcassidy2000/math/blob/b631d7fe337eb9e0c188aec6b40231e5007d2377/research/singleton-two-edit-improved-ray-onset-ceiling.md) gives one common short recurrence without finding or enumerating its rays.

**Theorem.** Given a bounded-width constraint decomposition of a two-edit bank with both base shores, binary demand k, and either a polynomially bounded scaled fractional defect or the instruction to count all optimal covers, the exact count is computable in polynomial bit time for fixed width. This includes unpaired swaps, one- or two-slot deletions, and arbitrary fractional slope. We count named multiplicity vectors, not different orders of the reads.

## One denominator for every marked cone piece

Use the cone C of nonnegative pairs (x,k) with every support weight at least k. It is pointed. Let τ=A/L in lowest terms be the fractional one-cover optimum, computable by rational linear programming. The grade δ=L·sum x−Ak is a nonnegative integer on lattice points; it stays zero exactly on the rational optimum face. An optimal primitive ray has 1≤k≤M where M=O(n⁴) is any effective bound from the two-edit ray estimate. Thus L≤M. All other primitive rays have k≤M too; rays of k=0 cause no problem since every nonzero such ray has δ>0.

Triangulate C into simplicial cones using only its existing rays (slice by a positive linear form first), and use inclusion-exclusion over common faces. A cone piece has at most n+1 rays. Its lattice series in z^k y^δ has a product denominator with one factor per ray; its numerator counts lattice points in the half-open parallelepiped of those primitive integer rays. In particular its numerator has z-degree at most (n+1)M, and no negative grading occurs. The assertions hold also for lower-dimensional intersections, using their induced lattices. This triangulation is a proof device, not a step in the algorithm.

To extract a fixed δ=D, all positive-grade ray factors can be expanded for at most D total copies. This increases z-degree by at most DM. Only rays on the optimum face can remain in the denominator. Each such ray has grading z^j for 1≤j≤M. Therefore the same explicitly computable denominator works for every piece and every D:
```
Q(z) = product_(j=1)^M (1−z^j)^(n+1).
```
After multiplication by Q, the exact-count series for grade D is a polynomial of degree at most deg Q+(n+1+D)M. This proof uses no bound on the *number* of rays or on the number of cone pieces.

## Recover the recurrence from small demands

Compute the prefix up to that degree with a bag DP. For a prefix demand u, the requested total multiplicity is c=(Au+D)/L; if this is not integral the count is zero. Otherwise enumerate the two base shore totals at least u with sum c. Keep bag weights and the two forgotten shore totals. Each one-for-one swap is a directed bounded-difference constraint, and each two-deletion row gives a two-slot upper bound; these use exactly the named edges in the decomposition. The prefix has polynomial demands and totals since τ≤n and D is polynomial. Multiply the prefix by Q to recover the numerator, then evaluate the requested binary-index coefficient by exponentiation in the constant-coefficient recurrence.

Integer intermediates may be reduced modulo 2^B, taking B>n log₂(c+1), because the nonnegative answer is at most (c+1)^n. This also guarantees polynomial output bit length. The constants in M can be obtained directly from the signed-forest substitution and two-by-two cross products of the cited ray proof; no oracle for the cone triangulation is used.

For optimum counts, coordinatewise ceiling of an optimal fractional k-cover costs at most τk+n. Thus test D from 0 through Ln (discarding incompatible integrality) and return the first nonzero exact count. That loop is polynomial because L≤M. This counts the entire optimal fiber at the original k. It is stronger than reducing k to a single eventually periodic representative, which can preserve the optimum defect but cannot preserve how many covers attain it.

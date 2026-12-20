# Fixed active staircase names have an exact cofactor mass

The [first-order reciprocal-area formula](https://github.com/eliottcassidy2000/math/blob/24c9cd701acfa5ad54de183bcd17aaf34a46df5b/research/euler-staircase-five-read-reciprocal-area.md) gives, for r fixed active even sites A and an (r−1)-element set J of inactive odd sites, a signed coefficient
```
(-1)^(r−1) det[1 | B_J]^2,    B_(a,j)=2/(π(a−j)).
```
The sum of the absolute coefficients over every unordered J, including all distances, is exactly r. There is also a geometric footprint: dividing by r yields the projection-determinantal measure of the centered reciprocal columns.

Proof. The r rows of B are orthonormal on the entire odd lattice. The square norm is (4/π²)∑_{t odd}1/t²=1. At distinct even a,b, partial fractions reduce the inner product to the difference of two translated odd reciprocal sums; centered partial sums of that difference tend to zero (the endpoints displaced by a fixed even amount contribute O(1/M)). The original product is absolutely summable. Let U be an r×(r−1) matrix with orthonormal columns spanning the perpendicular complement of 1. Rotating the active basis gives
```
det[1 | B_J]^2 = r det((UᵀB)_J)^2.
```
The rows of UᵀB are orthonormal. Cauchy–Binet on finite truncations, followed by monotone convergence of the sum of squares and convergence of the finite Gram matrices, gives total mass r. Equivalently the normalized weights are the maximal minors of the rank-(r−1) orthogonal projector K=Bᵀ(I−11ᵀ/r)B.

In particular the total normalized mass of probes using any specified inactive site j is exactly
```
K_(j,j)=Σ_a B_(a,j)^2 − (Σ_a B_(a,j))²/r.
```
This follows by inserting a weight on column j in Cauchy–Binet and taking the coefficient linear in that weight. Far from all the active sites the leading reciprocal term cancels: for fixed A as |j|→∞ the inclusion probability is (4/π²)·Σ_a(a−mean(A))²/j⁴+O_A(|j|⁻⁵). Thus far inactive probes have cumulative mass O_A(R⁻³), not the O_A(R⁻¹) one would get by bounding their individual raw column norms. At (0,2,4) the two inactive separators {1,3} alone consume 16384/(243π⁴) of this normalized mass, about 69.2%.

This is a coefficient identity for the local limiting staircase experiment, not a bound on a complete adaptive decision tree or a result about actual prime runs.

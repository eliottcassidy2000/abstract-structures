# Sharp probe counts against dense nonnegative rivals

The [totally positive mass-tomography kernel](https://github.com/eliottcassidy2000/math/blob/dd5fe6ac517b9d258344838dcd978d527a3ff342/research/arithmetic-tensor-one-outlier-mass-tomography-total-positivity.md) distinguishes two k-sparse profiles with 2k masses. The question here is harder: only the **true** nonnegative profile is known sparse; its nonnegative rival may occupy every coordinate.

Suppose D≥2k+1 ordered nodes 0<u₁<⋯<u_D<1 are allowed, and k≥1. Then the sharp worst-case number of distinct masses is **2k+1** without knowing the total, and **2k** with the total given. The same holds for the first consecutive derivatives at one frame, with u replaced by v=u/(1−s₀u) and derivatives rescaled to the moments μⱼ=Σᵢcᵢvᵢ^j. Lower bounds hold for any choice of distinct mass values, not just a fixed bad design.

## Upper and lower bounds

The signed difference between a nonnegative rival and the true profile has at most k negative entries, so it has at most 2k sign changes after deleting zeros. If a sampled matrix has r rows and all ordered maximal minors positive, a nonzero null vector must have at least r sign changes, provided all its ordered smaller row-bank minors are also positive. Here is a direct argument. If there are s<r sign changes, retain s+1 rows. Insert a test column at a real node strictly between each two successive sign blocks, and form the determinant of these s test columns followed by the variable column. As the variable crosses each test node the determinant switches sign; on the allowed discrete nodes its magnitudes are positive. Expansion in the variable column gives a row combination. Up to overall sign its values agree in sign with all nonzero coordinates of the supposed null vector, contradicting orthogonality.

The same determinant test works with the constant row 1 included when the total is known. Its ordered minors are positive: expand the other rows into positive powers of u and use Cauchy–Binet, with exponent 0 supplied only by the constant row. The jet version is ordinary generalized Vandermonde, with the same proof at variable node v.

For the lower bound take only r=2k measurements without the total (or r=2k rows including the total), and any 2k+1 columns. The alternating cofactors of this r×(r+1) array give a nonzero null vector with exactly k entries of one sign and k+1 of the other. Taking its positive and negative parts gives a k-site true profile and a nonnegative k+1-site rival. Dropping measurements preserves that example. Thus the extra sample when the total is unknown is not a proof artifact.

## Endpoint improvement and an explicit jet error certificate

If b∈{0,1,2} endpoints of the allowed node array belong to the true support S, the difference has at most 2k−b sign changes. Therefore 2k−b+1 rows suffice, counting the total row if known. For a fixed support these bounds are sufficient, not asserted sharp if the support has additional adjacent nodes.

For jets one can also bound the *total leaked mass outside S* rather than merely decide exact equality. Define
```
P(v) = v^η · (v−v₁)^e_L · (v_D−v)^e_R
       · ∏_{i ∈ S, 1<i<D}(v−v_i)^2,
```
where e_L,e_R indicate whether the two endpoints lie in S, and η is 0 if the total is available, 1 otherwise. This polynomial has degree 2k−b+η, vanishes on S, and is positive on every other allowed node. Write P(v)=Σ aⱼ v^j and let γ=min_{i∉S}P(v_i)>0. If the rival's normalized moments differ from the true profile by at most εⱼ at the corresponding orders, then
```
total rival mass outside S ≤ (Σ |aⱼ| εⱼ) / γ .
```
The estimate follows by summing P against the rival and using that the true sum is zero. It gives the exact certificate coefficients and a local leakage margin; it is not an estimate independent of node spacing. It applies to an arbitrary dense nonnegative rival and does not require bounded integral weights.

## Archive connections

- [Exact versus noisy traces](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/exact-vs-noisy-traces): the alternating null circuit makes one fewer probe fail before any noise is added.
- [BSD marked jet comparisons](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-path-jet-comparison): retaining the total adds a true zeroth jet; it cannot be inferred from the positive-order noisy readings without paying a probe.
- [Gilbreath staircase address and survival](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-staircase-address-survival.md): a marked endpoint changes the needed one-sided budget here, but the nonnegative common-profile hypothesis has not been established for prime-gap ancestry.

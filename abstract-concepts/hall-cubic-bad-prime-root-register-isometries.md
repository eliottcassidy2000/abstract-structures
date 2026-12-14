# Bad-prime Hall cubic: exact marked root transport

**Input.** The [local field table](https://github.com/eliottcassidy2000/math/blob/5af1d78850c472c898090a349e65e28f5b5c5fab/research/hall_cubic_exact_bad_prime_fields_common_pure_cubic_20261214.md) shows that the irreducible shells of
```
f_k(X)=X³−X²+3k²X−k²
```
at p=2 (v₂(k)=0) and p=3 (v₃(k)=−1) both live in the marked normal closure Q_p(cube_root(2), ζ₃). The [ramified Frobenius atlas](../concepts/ramified-frobenius/README.md) distinguishes such a fixed field from a specified identification of its roots across parameter values. Here the latter comes from valuation, not a choice of radicals.

**Exact transport.** For k,l in one shell, with k²≠l², each root x of f_k has a unique root y of f_l closer than the separation of the roots within either polynomial. The matching is Galois-equivariant and composes across three parameters because p-adic balls of the same radius are either equal or disjoint. Normalize v_p(p)=1. The distances, written as valuations, are:
```
p    Within-polynomial separation       Matched difference x−y
2               1/3                        v₂(k²−l²)−1/3
3              −1/2                        v₃(k²−l²)+1
```
The off-diagonal inter-polynomial differences have the within-polynomial valuation. At 3, with h=3k and h'=3l, the matched formula is v₃(h²−h'²)−1. At equal square parameters the roots and their labels are identical. Thus the root transport preserves exactly the square parameter, rather than the sign of k.

**Proof.** The local normal closure acts as S3 on the roots, so their three pairwise difference valuations all equal d=v_p(discriminant(f_k))/6. The discriminant is 4k²(−27k⁴+9k²−1). Its valuation is 2 on the 2-adic shell and −3 on the 3-adic shell. The identity
```
f_l(x)=(l²−k²)(3x−1)
```
reduces the comparison to one scalar. The valuation of 3x−1 is 1/3 at 2: translate f_k at 1 to obtain the Eisenstein polynomial Y³+2Y²+(1+3k²)Y+2k², so v₂(x−1)=1/3. At 3, Z=3x−1 satisfies Z³−3(1−(3k)²)Z−2=0; this monic integral equation with unit constant has Z a unit (or reduce it modulo 3). Consequently v_p(f_l(x))>3d: at 2, k²−l² is divisible by 8; at 3 it has valuation at least −1. At least one root y of f_l must then have v_p(x−y)>d; at most one can by the ultrametric inequality. The other two distances equal d. Subtract 2d from v_p(f_l(x)) to obtain the table. The distinct roots of f_k occupy disjoint such balls, so the matching is a bijection.

**A coarse check and its limit.** The resultant is exactly 2(l²−k²)³ since the product of 3x−1 over the roots of f_k is −27 f_k(1/3)=2. This gives the summed valuation but does not in itself give the matching. The equilateral root geometry is the step that makes the scalar read sufficient. This is a local metric result about a finite Hall gauge family, not a global splitting claim, leakage extremum, or solution of Erdős #600.

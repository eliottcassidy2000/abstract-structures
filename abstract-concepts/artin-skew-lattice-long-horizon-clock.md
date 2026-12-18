# A skew reciprocal lattice beats the independent long-progression clock

For the optimal horizon T_k for the named harmonics {0,1,…,k}, the independent clock gives a lower saving coefficient 4π. The following exact positive correlated construction improves it to
```
liminf k(4π−T_k) ≥ 2π(1+2/√3) ≈ 13.53838.
```
This complements the [three-edge upper certificates](https://github.com/eliottcassidy2000/math/blob/0e00e6ab590ad58ab5dcd6ff4405ecfd21be7e52/research/littlewood-artin-mixed-hexagon-inscribed-triangle-constant.md); it does not claim the optimal coefficient. Variable phase shifts and frequencies are normalized to the unit torus in the proof, then multiplied by 2π.

Take positive integers a,b, set S=2a+b and D=a²+ab+b², and let A have columns (a,−b),(b,a+b). The frequency lattice Aℤ² has shortest nonzero hex norm a+b for H(x,y)=max(|x|,|y|,|x−y|). Indeed the two coefficients of A⁻¹(x,y) each have modulus at most (a+b)H/D, by writing the first numerator as a x+b(x−y) and the second as b x+a y. If H<a+b they are integers of modulus <2; among the eight nonzero coefficient pairs in {−1,0,1}² the minimum is a+b, by inspecting the two columns, their sum and their difference.

For d=⌊k/(a+b)⌋+1 the lattice dAℤ² has no nonzero measured frequency. A uniform translated coset of its annihilator (dA)^(−T)ℤ²/ℤ² therefore kills every mixed read *exactly*. Take the phase coset −q/(dD)+(dA)^(−T)ℤ²/ℤ², q=(a+b,a), and use the least nonnegative lifts in [0,1)². The deficits from the unwrapped upper corner (1,1) have strictly positive coordinates: on multiplying them by dD their possible lattice class is q plus the span of (a+b,−b),(b,a).

Here is the infinite empty-triangle certificate. Every point in that class has coordinates
```
x=(a+b)U+b(V−1), y=aV−b(U−1), x+y=aU+(a+b)V
```
for integers U,V. If x,y>0 and V≤0 then y>0 forces U≤0, impossible by the sum. If U≤0 the condition x>0 forces V≥2 and U>−b(V−1)/(a+b), giving
```
x+y > (D V+ab)/(a+b) ≥ (2D+ab)/(a+b) > 2a+b.
```
If U,V≥1 their sum formula gives x+y≥S, with equality at q. So the optimal horizon of this particular coset (with these lifts) is exactly 4π−2πS/(dD). It is attained at the point with deficits q/(dD), which lie in (0,1). The support size is d²D.

As k→∞ with a,b fixed, k/d→a+b. Optimizing (a+b)(2a+b)/D over b/a>0 gives 1+2/√3 at b/a=(√3−1)/2 (differentiate the rational function, or complete its quadratic discriminant). Approximating this ratio by fixed rational choices gives the claimed liminf for *all* k, not just a subsequence. The small choice (a,b)=(3,1) already gives (56/13)π. This argument is a finite positive clock construction on a rational mesh, not an Artin zero-location result.

## Exact leading constant for every lattice clock

The constant is not an accident: it is 2π times the planar flatness constant. For this subsection a lattice clock means uniform measure on a translated finite subgroup of the phase torus, with the least nonnegative lift in each coordinate. Any other nonnegative lifts of those same phases only increase the horizon.

Let L be the inverse image of the subgroup in ℝ², so L contains ℤ². The nonzero integer characters that do not vanish are exactly the dual vectors L*. Exact cancellation therefore requires `min_{0≠u∈L*} H(u)≥k+1`. If the clock realizes horizon 4π−2πh, the open upper-corner triangle of side h is lattice-free under the translated L (initially use side min(h,1) so it is within the unit square). A triangle of this shape has lattice width
```
width_L = side length · min_{0≠u∈L*} max(|u_1|,|u_2|,|u_1−u_2|).
```
This is immediate from the three values of the linear functional at the vertices. [Hurkens's planar flatness theorem (1990)](https://research.tue.nl/en/publications/blowing-up-convex-sets-in-the-plane/) bounds the width by 1+2/√3 for any affine planar lattice. For k≥2 it first implies h<1, and then gives the finite inequality
```
4π−T_k(lattice) ≤ 2π(1+2/√3)/(k+1).
```
Combined with the skew clocks above, this proves an actual limit, not just a bound, for uniform lattice clocks. An unrestricted family that beats this leading coefficient must depart from uniform subgroup/coset designs; the argument does not apply to arbitrary positive measures with finitely many zero moments.

## In any dimension: the coefficient is the simplex flatness constant

For d input clocks plus the sum port, normalize the torus to periods one. The measured frequency bank for the named progression {0,…,k} is exactly the integer points u with
```
W(u)=max(0,u_1,…,u_d)−min(0,u_1,…,u_d) ≤ k.
```
Indeed u_j=n_j−n_0 with all n_j in [0,k] iff that range constraint holds. For a uniform lattice-coset clock, exact cancellation is equivalent to the shortest nonzero dual frequency having W≥k+1. In physical coordinates, a saving h from full unit-cube horizon d leaves an empty corner simplex of side h, initially truncate at side 1. The lattice width of the standard simplex Δ=conv(0,e_1,…,e_d) in direction u is exactly W(u). Let Flt_s(d) be the supremum of the widths of full-dimensional hollow simplices for the standard lattice, equivalently arbitrary affine lattices by changing coordinates. The corner argument gives the upper saving coefficient Flt_s(d) in unit-turn units.

The converse holds, including rational clock realizability at every large k. Normalize any hollow simplex by an invertible affine change into Δ with respect to an affine lattice y+L. Shrink Δ slightly by homothety toward its barycenter, obtaining a compact simplex lying in its interior. It is then disjoint from the affine lattice with strictly positive distance, since only finitely many lattice points lie in any bounded enlarged region. Rationally approximate the lattice basis and offset; on the same compact set disjointness survives. The dual shortest W is continuous under such changes: inverse norm bounds restrict all candidates near the minimum to a common finite coefficient set. Translate and rescale to a missing positive-corner simplex of side s, and clear denominators in the rational dual basis. More explicitly, if L*=Bℤ^d and A=Q B is integral, then d_k Aℤ^d with d_k=⌊k/(Q μ)⌋+1 (μ=shortest W for B) is a valid frequency lattice. Its annihilator is (Q d_k)^−1 L, so put a scaled copy of the empty simplex next to the cube's upper corner by choosing the physical coset translation. The phase width saved is at least s/(Q d_k), and k times that saving tends to sμ, the width of the original rationally approximated hollow simplex. Taking the supremum and arbitrarily small shrinkage proves:
```
lim k(2πd−T_k(lattice,d)) = 2π Flt_s(d).
```
The self-dual dictionary is exact: the (d+1)-vertex simplex gives all measured pairwise differences through its width, and the same simplex is the hole at the physical horizon. A general convex-body flatness constant is unnecessary here; neither does the theorem extend the limit to nonlattice clocks.

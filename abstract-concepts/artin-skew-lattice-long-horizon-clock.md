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

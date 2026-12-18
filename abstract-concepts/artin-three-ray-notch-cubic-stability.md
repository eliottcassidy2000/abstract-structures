# The three-ray notch has a sharp cubic-root stability law

One port at a repeated root has [square-root stability](https://github.com/eliottcassidy2000/math/blob/e0389cbba270cfba6e4ec28df9a58c958462456a/research/weil-artin-positive-notch-binomial-rigidity-sharp-stability.md). Three *simultaneous* rays at their [first exact notch](https://github.com/eliottcassidy2000/abstract-structures/blob/fcde21d3de7857c3213f67ced95c1bad88960fdf/abstract-concepts/artin-three-port-positive-clock-budget.md) have cubic-root stability, with a whole equality family rather than one law.

Take frequency 1 by scaling. Write Δ_t for nonnegative triples with sum t. The target is E exp(i a_j)=0 separately for j=1,2,3. In the ambient phase space use Wasserstein W₁ with ℓ¹ transport cost. If t=2π+ε and the maximum residual modulus is at most η, the distance to the set of exact laws on Δ_(2π) is at most C(ε+η)^(1/3) for small nonnegative ε,η. The exponent is sharp even at η=0.

## Upper bound and the equality set

Rescale the law to Δ_(2π), at transport cost ε. Its three moments are O(ε+η). The rotated-sine identity at t=2π implies
```
E[sin(a_1/2) sin(a_2/2) sin(a_3/2)] = O(ε+η).
```
Sort the coords as a≤b≤c. We have b≤π and a+b≤4π/3. Thus sin(a/2), sin(b/2), sin(c/2)=sin((a+b)/2) are bounded below by fixed positive multiples of a, b, a+b. Their product dominates a³. Projection to the boundary by zeroing a smallest coordinate and adding its mass to another costs 2a, so Jensen bounds the expected transport by C(ε+η)^(1/3). At ε=η=0 support on the boundary is forced.

For an actual exact law rather than just boundary support, let K be the convex hull of the three complex moment coordinates of boundary points. Zero is in its relative interior: half of uniform edge arclength and half of uniform edge midpoints gives an exact law with full boundary support. Indeed the common real moment is 1/3 for arclength and −1/3 for midpoints; the imaginary means vanish. A supporting linear functional at zero would have to vanish everywhere by continuity and full support. Hence K contains a relative ball about zero. Mix the projected law with O((ε+η)^(1/3)) mass of a boundary law whose moment points oppositely in that ball. This makes all moments exactly zero and costs the claimed amount. For permutation-invariant laws the equality family is especially simple: choose an edge uniformly, assign split angle s and 2π−s in random order, and require E cos(s)=−1/2. Uniform vertex/midpoint mixing is only one example.

## Sharpness: move the corner, not the edge midpoint

For r>0 small use the symmetrized banks
```
A=(r,r,t−2r),        B=(t/2,t/2,0).
```
Their common port moments, rotated by −t/2, have opposing real parts near −1 and 1/3. Choose λ(t,r) for A so the real part of the mixture is zero. Then λ=1/4+O(r²+ε²) for t=2π+ε. The imaginary part, uniformly for ε=O(r³), is
```
−sin(t/2)/3 − (4λ/3) sin²(r/2) sin((t−2r)/2)
= ε/6 − r³/12 + O(r⁵).
```
It changes sign between ε=r³/4 and ε=r³, so some exact mixture has ε=r³/2+O(r⁵). At least λ of its mass is distance ≥r from the full-turn boundary, which contains every exact full-turn law. More concretely, the zero coordinate of any proposed boundary image costs at least r on every A atom, whatever coupling is used. This gives the sharp lower bound.

It is the *corner* that changes the exponent: two small coordinates contribute their product and the third sine is their sum to first order. On a compact portion of an edge away from corners the same sine certificate is only first order in the distance to that edge. This is a positive continuous clock theorem, not a statement about where Artin frequencies occur.

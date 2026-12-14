# Seven orthogonal occupancy modes at Erdős–Straus saturation

Start with the [eight-pattern functional Gaussian law](https://github.com/eliottcassidy2000/math/commit/b05e16357de048aa1365df3f311c28f35604654d). On a fixed scaled window [c,d] with c>0, use its variables T and m, and let Y_{i,m} be the indicator that row m has label i, for i in the three-label set {0,+,−}. Put h_m=1−exp(−T/φ(m)). For each of the seven nonempty subsets S of labels, retain the rowwise interaction
```
Z_{S,m} = ∏_(i∈S) (Y_{i,m}−h_m).
```
Then the seven processes T^−1/2 Σ_(cT≤m≤uT,m≡3 mod 4) Z_{S,m} converge jointly to **independent time-changed Brownian motions**. For a mode of order k=|S| the variance clock on [u,v] is
```
(1/4) ∫_u^v E[(e^(−V/z)(1−e^(−V/z)))^k] dz,
```
with V the odd-prime totient-ratio Euler product of the source. This gives distinct clocks for three singles, three pairs and one triple. No division by h_m or 1−h_m is required, so rows arbitrarily close to saturation cause no unbounded weights.

**Proof.** In the independent model in the source, the three occupations at m are independent Bernoulli(h_m). Each nonempty product is centered, and the covariance of two distinct products is exactly zero: an index in their symmetric difference occurs to the first power and has mean zero. The variance of order k is [h_m(1−h_m)]^k. These products are bounded. The fixed-row transfer in the source applies to every mixed moment with arbitrary bounded deterministic rowwise coefficients: expand the products in the at-most-eight indicator patterns and use the uniform fixed-pattern estimate before summing. Coincident real labels can be replaced by the source's synthetic labels at a cost o_P(√T) affected rows, uniformly through the window. The arithmetic averaging and fourth-moment tightness proof therefore give the displayed clocks and zero cross-covariances, hence independence in the jointly Gaussian limit.

**No information is lost within a row.** The constant and these seven products are a basis of functions on the eight label words. For example the raw pair Y_iY_j equals Z_{ij}+h_m(Z_i+Z_j)+h_m², and the triple expands likewise. Thus the pair/triple fluctuations are not absent just because the three single-label processes are independent. Centering by a globally averaged occupancy instead can leave lower-order contamination; the exact subtraction uses that particular row's φ(m). This is the critical-window counterpart of conditioning on the marked vertex before taking the three-pair-and-one-triple read. It is a law for these certificate statistics, not a conjecture proof.

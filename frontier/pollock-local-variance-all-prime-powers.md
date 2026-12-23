# The elliptic fluctuation stays at the first digit

Let p≥5, a a p-adic unit, F=x³+ax, and D_e(t)=p^(-e) #{(x,y) mod p^e : F(x)+F(y)=t}. The target is uniform. Write χ for the quadratic character. The [first-digit variance](https://github.com/eliottcassidy2000/math/commit/baaad24a2f7cedd49e09bd0fe8f2973e0b4a3e39) extends exactly:
```
Var D_e = Var D_1 + 6·1[χ(−3a)=1] (p^(-2) − p^(-e−1)).
Var D_1 = (2p−4−3χ(−3)−3χ(−3a)−χ(−a)t_p)/p².
```
Here t_p is the trace of y²=x³+x²+x. CRT and the unit changes of variables give the same local law for the tetrahedral and octahedral charts. This does not give a global additive basis.

## Proof through quadratic fibers

Compatible uniform targets make the densities a martingale: each old ordered pair has p² lifts across the p targets over its old target. Smooth residue pairs contribute constant density across each target residue. The [singular lifting charts](https://github.com/eliottcassidy2000/math/commit/d3fc59ff2748a8ee16067f36962a10d538fa687c) give critical classes with multiplicities 2,1,1 when χ(−3a)=1, and none otherwise. The double class is t=0 with identical split contributions; the two single classes are nonzero critical values and split exactly when χ(−1)=1.

Put q=1/p. Conditionally on a critical first digit, the variable part of D_e for e≥2 is b·1_B Z_(e−2), with b the class multiplicity, B the event of matching the second digit (probability q), and Z_l the normalized quadratic density at a uniform target after removing p². Its mean is bq. Both quadratic types satisfy Var Z_l=q(1−q^l). Indeed in the infinite limit the split product has density (1−q)(v+1), with v geometric, and the anisotropic norm has density (1+q) times the indicator that v is even. Both have mean 1 and variance q. Conditioning on the first l digits leaves no uncertainty off the zero class, and on the zero class the geometric tail is fresh; for the norm it either preserves or exchanges the two values, with the same variance. Total variance then gives the claimed finite-depth formula, with Z_0=1.

The conditional variance in a critical residue is consequently b²[q−q^e]. Each residue has probability q, and the squared multiplicities sum to 6. This yields the theorem at every e, with e=1 automatic. The first-digit Frobenius term is exactly preserved; no further trace is needed for the variance.

## The third moment does see the split

For the density limit D∞, consider the centered refinement R=D∞−D_1, not the full centered density. The infinite quadratic raw third moments are 1+4q+q² (split), from the geometric generating function, and (1+q)² (anisotropic), from the two-point law. Substituting the second-digit gate and subtracting its conditional mean gives conditional third moments b³(q+q²) and b³(q−q²), respectively. Therefore
```
E R³ = 1[χ(−3a)=1] · [10q² + (8+2χ(−1))q³].
```
This separates the two quadratic types which were invisible to conditional variance. The geometric target valuation has finite moments of all orders, so these moments of the density limit are well-defined.

Checks: 174 full target histograms for all nonzero a modulo p=5,7,11,13,17,19, through depth 4 subject to p^e≤3000, agreed with the variance identity by integer convolution and an exact energy comparison.

Three prior mathematical connections:
* The [two-octahedron Pell chart](https://github.com/eliottcassidy2000/math/commit/d3fc59ff2748a8ee16067f36962a10d538fa687c) explains why the double critical class contributes coherently with a squared weight, rather than as two independent squares.
* [Dominant monomial squareclasses](../concepts/dominant-monomial-squareclasses/README.md) distinguish an anisotropic radial valuation from the product's two independent coordinate valuations; this distinction reappears at the third moment.
* [Ramified Frobenius](../concepts/ramified-frobenius/README.md) is a comparison, not an input: a first-digit trace and higher-digit lifting data are different invariants. Here the latter are calculated entirely by the two tangent forms.

# Marked forks and unconditioned path stretches

- **Carrier:** a named path from a latent root to a new query in a broadcast tree.
- **Mark:** the depth at which an earlier leaf read branches away. Different depths charge distinct earlier leaves.
- **Move:** contract all unmarked interior vertices *before* tilting the transition by the endpoint likelihood.
- **Read:** conditional distinguishability at the next leaf. The terminal unmarked stretch is honest transition, not a tilted one.
- **Defect:** permitting an independent tilt on every physical edge gives too much contraction power in an asymmetric channel. It becomes exact as a block comparison on the symmetric line.
- **Composition:** stochastic matrices compose first inside a stretch; binary contraction factors multiply between marked stretches. See the [block proof and the 17,496-history check](https://github.com/eliottcassidy2000/math/blob/8dbf6d52a659b2e4c17f7ddad82e79192c1d694c/research/nemenyi-asymmetric-broadcast-marked-fork-contraction.md).

**Varying levels.** If P_i=Π+λ_i(I−Π) with common positive stationary law π (Π has both rows π) and 0<λ_i<1, the same block proof works even when the λ_i and branching factors vary. Replace the length of a stretch by w=−½Σ log λ_i; its collapsed eigenvalue is exp(−2w) and its tilted coefficient is exp(−2 asinh(2√(π₀π₁)sinh(w))). For any fixed total prefix weight W and number b of marks, Jensen bounds the prefix factor by exp(−2b asinh(2√(π₀π₁)sinh(W/b))). The bound is attained by the relaxed weight allocation only if its stretch weights are equal in the asymmetric case; legal cut placements may not achieve that partition. If the stationary laws vary, the block transition still exists but its coefficient must be computed from the actual matrix product.

The [Gilbreath local-edits card](../concepts/local-update-global-read/README.md) has a parallel accounting rule: credit a read only when its retained named support can distinguish a rival. There the arithmetic is clearing rival supports, not a stochastic product along a single path. Neither result predicts the behavior of unobserved consecutive-prime tapes.

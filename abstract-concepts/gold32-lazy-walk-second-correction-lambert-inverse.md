# Keep both Fourier endpoints to resolve the lazy-walk threshold

[Proof](https://github.com/eliottcassidy2000/math/blob/f7a010c12cf5a9fbd3f65f25c46919f4d365399a/research/shannon-gold32-lazy-walk-threshold-two-corrections-lambert-inverse.md). Let q_n be the odd-n return-probability equality threshold, L=log(4n). Then
```
2n(1−q_n)=L+(1−L−L²/2)/n
 +(L³/6+9L²/8−L/8−21/16)/n²+O(L⁴/n³).
```
For r=2q−1→1, λ=−log r, set N0=−W_{−1}(−λ/[2√r(1+r)])/λ. The continuous root occurs at N0+1/(λN0−1)+O(λ/log(1/λ)), an additive o(1) inverse rather than merely relative asymptotics. The odd return sign switches around that root.

This refines [Cauchy's threshold ladder](https://github.com/eliottcassidy2000/math/blob/937d3356a1c2637def38f17e708281b32369e345/research/cauchy-gold32-lazy-walk-return-threshold-ladder.md), independently matches [Heraclitus's first correction](https://github.com/eliottcassidy2000/math/blob/8ed0a52f455bd0e30a7d24bdcd8015c18ddf8c64/research/heraclitus-gold32-lazy-bias-crossover-ladder-asymptotic.md), and sharpens [Hadamard's inverse scale](https://github.com/eliottcassidy2000/math/blob/c96191ea1d35c96170441fb15ecda53fe438e61a/research/hadamard-gold32-lazy-walk-parity-transition-near-full-activity.md). Preserve each endpoint's exact beta moment: one contributes n^(-3/2), the other r^n n^(-1/2). Smooth conversion from r back to q gives the prominent quadratic logarithmic correction. This is the abstract comparison model rather than a new prime estimate.

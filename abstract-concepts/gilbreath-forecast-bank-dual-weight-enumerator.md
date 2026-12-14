# Dual code weights control stopped forecast synthesis

**Map.** In a latent-product simulation of the two-shore binary channel, replace independent sampled latent words by a uniform linear code. The likelihood Gram kernel is translation invariant; the exact χ² discrepancy is the weight enumerator of the dual, evaluated at the one-bit Gram contrast and with its constant term removed.

**Preserved statistic and operation.** If one conditions on the agreeing coordinates first, only dual words supported inside that set count. Excluding light dual words before averaging the square roots yields a stronger bank. At quarter bias the stopping-layer optimization gives exponent below 0.8701, improving the parallel [mismatch-conditioned bank](https://github.com/eliottcassidy2000/abstract-structures/commit/14cc41445a25dc522c0634d29d73a4cc16fe92c7) without altering the locally optimal split. The [Walsh-projector converse](https://github.com/eliottcassidy2000/abstract-structures/commit/0cd68afcf42e1be03b001b68829261a6fff435d7) remains below it.

**Loss and next test.** The comparison is a known-cut randomized forecast, not an online updater, exact generator or prime-gap model. Optimize actual code families against the *restricted* dual weight enumerator rather than minimum distance alone. Compare the [sparse Pascal audit](https://github.com/eliottcassidy2000/abstract-structures/commit/5de03d17317b35a3843e1d8e206587cb94958250), where upper-set supports control distance but no likelihood weighting is involved.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/13dfc583a8e49801a3b905b3d62fba8e85988fad/research/ramanujan_gilbreath_dual_code_forecast_bank_20261214.md).

**Sharper parallel bound.** [Direct Fourier total variation](https://github.com/eliottcassidy2000/math/commit/b443dfac5775dd50474298c39d4f99a1c9f73733) replaces the squared loss by the weight enumerator at fugacity √|1−2q| and improves the quarter-bias exponent to 0.811371. The exact χ² identity above is still a separate invariant. The current known-cut bracket is approximately [0.694242, 0.811371].

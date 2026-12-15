# Pascal depth parity decides whether a second phase bank aliases

**Carrier.** Finite-support linear read functionals on a binary difference row, with nonnegative anchors and shift z. The coefficient module is free on 1 and z over R=F₂[z²]. The linearized difference operator is 1+z, including for absolute differences reduced mod 2.

**Marked comparison.** Read even anchors at depths d and d+s. Cancel the common factor (1+z)^d. For s=2k the deeper bank stays in the first span. For s=2k+1 its odd-coordinate projection is multiplication by (1+z²)^k, hence injective; pooling with the first bank misses exactly k directions from the full row. At s=1 the missing odd read is the XOR of the paired even reads. The quotient for larger odd gaps is the degree-k boundary module F₂[t]/((1+t)^k).

**Related but distinct.** The [period-four ribbon](cap-two-hidden-block-phase-rank.md) starts with an additional constrained seed, so distinct physical phases can already alias. The [coprime Frobenius grid](coprime-frobenius-grid-axial-erasure-flow.md) retains named coordinates, but its coefficient spans are finite-field extensions, not Pascal modules.

**Status and next test.** [Proof and examples](https://github.com/eliottcassidy2000/math/blob/ca8a4526d9d28e01bc7ec8722e7ca53d2307ff77/research/weil_project11_quadratic_odd_subclock_all_ranks_and_pascal_phase_split.md). Exact at every parity depth on any row, including consecutive primes. Not independence of random prime values, an integer carry certificate, or a parity-run bound. Next test: endpoint losses for unequal finite crop windows.

# Paley digits under lies: optimal adaptive query order

[Proof and exact transcripts](https://github.com/eliottcassidy2000/math/blob/b0a707fe9570faf7c963d595ab47b83536bc75fd/research/ramanujan_tate_paley_digit_adaptive_lie_budget_20261214.md) · [wild inertia splice](2026-12-14-wild-inertia-recovery-dyadic-kernel.md)

**Dictionary.** The last residue digit in the independently shifted Tate experiment is a Paley row, or the corresponding Legendre matrix row at coefficient primes 1 mod 4. Each probe reads one ternary column. Its zero branch can isolate only one digit.

**Method.** Weight each candidate by its remaining binary lie-ball volume. The change between provisional child weights is a weighted Legendre sum. Exact translate covariance bounds its root-mean-square imbalance, and the normalized weights remain bounded over the full scan. A lower bound follows by taking binary branches and charging the lost weight of at most one zero candidate at each stage. Adaptive complexity for s fixed lies is log₂ ℓ+s log₂ log₂ ℓ+O_s(1); erasures add at most one query each.

**Boundary.** This is one digit at a known prefix. Linked charts have different measurements, and joint noise across uncovered digits is a separate decision problem. No thickness height bound.

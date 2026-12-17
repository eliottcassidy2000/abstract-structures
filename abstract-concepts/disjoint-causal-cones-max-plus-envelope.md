# Disjoint causal cones and a max-plus envelope

**Move.** Evaluate a Cartesian family of discrete certificates without running the entire family. If the marked options have disjoint forward influence cones at a splice row, a splice coordinate sees at most one option group. Compute the coordinatewise maximum independently in each group.

**Transfer.** After the splice, a shared recurrence of the form max of parent scores minus fixed edge charges preserves arbitrary finite maxima. Thus the propagated envelope is the exact maximum of actual bank scores, even if different banks achieve the maximum at different sites and their rows never coalesce. To recover a witness to failure, follow its path back to one splice coordinate and take an actual option attaining that local maximum. This recovers one named bank, not all their witnesses.

**Failure modes.** Overlapping cones can require joint choices at a splice cell. Bank-dependent post-splice tolls can invalidate max preservation across banks. An additive combination of two parent scores can also mix incompatible maximizers. Neither a parity trace nor an unmarked endpoint substitutes for the conditional certificate.

**Connections.** [Sparse exception charging](../concepts/sparse-exception-charging/README.md), [Gilbreath proof and executable replay](https://github.com/eliottcassidy2000/math/blob/69bd6b410038c0369bc7fd5ce7a35e3cd9051c4c/research/gilbreath-five-bit-cartesian-bank-split-envelope.md), and the [dual reverse-budget sweep](https://github.com/eliottcassidy2000/math/blob/a52cad3bf788624c0edc6489e779e94a597efd61/research/gilbreath-five-bit-reverse-budgets-six-million-repair-jumps.md), which keeps the full boundary witness threshold rather than combining banks.

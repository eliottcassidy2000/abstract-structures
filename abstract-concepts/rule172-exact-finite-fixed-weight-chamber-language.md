# Finite Rule 172 seed counts from a chamber language

**Carrier.** Finite zero-padded seeds. A start/end-one chamber without internal 00 evolves independently after the deterministic separator. Chamber weight keeps seed length, number of ones, and the deadline/last-tick flags.

**Exact transfer.** Parse uniquely into zero prefix, chambers separated by at least 00, and zero suffix. A rational power series counts fixed-weight seeds by deadline and ties, including the padded boundary. Marking bonus penultimate zeros gives another joint coefficient. The inverse map concatenates chamber words with explicitly retained gap lengths. [Formula and direct cellular replay](https://github.com/eliottcassidy2000/math/blob/ff86005e013f60109f709895e40b7d6effdcabba/research/heraclitus-rule172-exact-finite-weight-tie-generating-function.md).

**Limit.** This is not a proof of a Rule 30 result or a permanent separator for prime differences.

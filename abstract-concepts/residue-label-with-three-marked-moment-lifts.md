# Residue label and three marked moment lifts

**Reusable rule.** Separate a finite residue label from the coordinates used to pay for higher precision. In the eight-slip Roth packet, the label is (sum mod 4, square sum mod 8, twice cubic sum minus four times the linear sum plus the square sum mod 16). Simple switches replace every mixed two-residue seed by a seed with three different residues and the same label. Once the three entries are marked, the five unmarked entries can be frozen. The named variables lift bijectively onto that entire moment coset.

- [Full proof and direct seed recipe](https://github.com/eliottcassidy2000/math/blob/3e71256ac4e01b354919a6247a84675b4b271654/research/roth-eight-dyadic-slips-table-free-marked-moment-charts-20261215.md).
- [Euler’s smaller membership filter](https://github.com/eliottcassidy2000/math/blob/4abbf477aeffec63943adaf1dd99f32b95635f45/research/roth-eight-slip-mixed-moment-three-bit-decoder.md) decides whether the coset belongs; the new marked chart constructs the lift without the table.
- [Uneven jet reduction](https://github.com/eliottcassidy2000/math/blob/6bfe83477462fef5c37c3ca45e4e9737983b878c/research/ramanujan_roth_coset_jet_mixed_precision_exact_reduction_20261215.md) is a different example of tracking named rather than total precision. These are local coordinates, not a common integral terminal witness.

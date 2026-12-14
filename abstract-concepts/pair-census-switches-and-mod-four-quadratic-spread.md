# Legal local switches and quadratic spread over a two-bit read

**Key:** pair-census-switches-and-mod-four-quadratic-spread. **Status:** proved for frozen comparison cones; not a prime-wall forcing theorem.

**Question and marks.** Keep the endpoints and all four ordered adjacent-pair counts in every binary comparison row. Pin any other forbidden sites. Choose legal switch masks whose supports never touch the same adjacent-sign edge. Simultaneously applying any subset of the masks then preserves every named census. Keep the physical comparison layers and the common even source vector attached to the output, not only the freely signed residue.

**Test.** Subtract the reference apex and divide by four; modulo four this produces a quadratic `P(z)=a·z+2Σ b_ij z_i z_j` on the switch variables. The polar matrix has diagonal `a mod 2` and off-diagonal `b`, by the XOR carry. For uniform switch subsets, the magnitude of the first character is 0 if the radical supports a nonzero value of P, and otherwise `2^(−rank/2)`. In particular a nonconstant low bit together with nonzero P on the radical is exactly the condition for uniformity across four lifts. This is a distribution test, not the complexity of learning the output by querying gates. One layer has no cross-switch path interaction.

**Witness and obstruction.** Beginning at the consecutive prime 3877, two legal adjacent swaps on different rows yield apices 4,4,4,12 modulo 16. Every row retains its ordered pair census and its endpoints. The unedited signs are actual; the edited signs are frozen alternatives. A second exact packet has full support, and a third has a balanced low bit without full support.

**Reuse.** [Farey–Fano XOR correction](farey-fano-quadratic-xor-correction.md) for forced polarization; [paired Pascal guards](fault-tolerant-parity-guards-paired-pascal-fold.md) for legal jointly toggled marks; [Erdős #25 face-local spectrum](erdos25-face-local-joint-residue-spectral-budget.md) for checking conditional rather than marginal support. For comparison, [actual prime packets, not just edits](https://github.com/eliottcassidy2000/math/blob/dd69a75a4a4d9cfec05d3b16c17287b765f8174b/research/heraclitus_gilbreath_actual_mod16_collision_preserving_all_row_pair_censuses_20261214.md) show a single legal swap coupled to a fixed later row. That is a different witness from independent pure joint switches.

**Next:** track rank and radical on banks with every comparison layer marked, then impose the original strict inequalities instead of assuming that legal edits are re-realized on prime inputs.

[Proof, exact replay, and full spectrum formula](https://github.com/eliottcassidy2000/math/blob/d08f54676bca1127a50feaada9d75bbf66426a8a/research/weil_gilbreath_pair_census_mod16_quadratic_spectrum_20261214.md).

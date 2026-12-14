# Exact ceiling hits: two extreme runs and one missing residue

A Gilbreath cell at the ambient cap forces every input in its cone to be one of the two endpoints of the allowed interval. For normalized prime gaps, these are 0 and H. Modulo 3 the word is either too short, forced alternating, or consists of hot runs on either side of one cool gap.

In the last case each additional prime limits two individual runs and their sum. The missing residue is the complement of two circular integer intervals, so the entire constraint reduces to an inverse-residue threshold. Lucas adds a no-common-binary-bit condition, whose attainable sums form a complete interval. Taking the smaller of these two ceilings gives the exact first forbidden depth without a word census.

**Failure test:** the first prime not dividing the hot half-gap need not give the strongest test; for H=104 it is 11, but 13 is decisive. Prime 3 and one selected extra prime always suffice at the optimal depth. Exact maximum-height exclusion is not binary cooling and does not settle the first column.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/cd3c7a0836dfc988f94762368db38f2c42b1f6bc/research/fermat_gilbreath_exact_ceiling_depth_all_caps_20261214.md).

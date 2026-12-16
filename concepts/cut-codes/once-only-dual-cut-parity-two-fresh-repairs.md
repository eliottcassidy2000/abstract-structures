# Once-only dual cut parity: two fresh repairs

[Proof and 1,522,574-case construction replay](https://github.com/eliottcassidy2000/math/blob/c59aec7bdcad283133be43d86ff5ab4ce12361ca/research/once-only-pooled-cut-parity-exact-many-band-budget.md).

**Object:** zero vs one nonzero vector in a marked band, with one wrong single-band linear measurement and no repeated functional. For each band the shortest all-zero bank is the even-weight code. A singleton positive forces the lie to be spent. Its possible alternatives span the band, so the only one-shot separator from zero is the already queried functional. Two fresh parities whose sum equals the old one repair it; in dimension three two independent even parities suffice instead.

**Exact cost:** Σ(d+1)+2 adaptive. The two-extra lower bound survives arbitrary reordering: if there is a single spare read on the all-zero path, the last and penultimate reads must be in its band, and puncturing the last one returns the even code. Fixed: Σ(d+r), with the shortest one-error syndrome bank given by 2^r≥d+r+1. Dimension below three is impossible.

**Scope:** use this beside the [physical cut card](physical-cut-detection-one-lie-petersen.md), not in place of it. For pooled parity, C3→C5 changes feasibility; with actual named edges it does not. For Petersen, pooling reduces the leading per-band cost from eleven to ten. The board topology dictates the raw bank; the pooled bank sees only cut-space dimension. A literal Collatz transfer would have to realize one independently faultable report of a pooled parity using the permitted cells.
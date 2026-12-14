# Keep local means; pool nonnegative centered defects

- **Carrier:** exact-score star lifts, with vertex choices and edge choices indexed by color.
- **Mark:** one choice per group and a first moment per color. A binary group read together with conserved digit sum detects every carry.
- **Move:** center the square error of every incident endpoint at the selected label for its color. Add these nonnegative square errors across colors.
- **Read:** translate the sum back to one raw second moment using the marked local counts and first moments. Once those marks survive, zero pooled error implies all individual errors are zero.
- **Lost data:** without those marks, a raw scalar second moment is blind to which ports matched. For example, at two ports with selected labels 1 and 2, exchanging the two observed labels leaves the sum of squares unchanged but violates both port means.
- **Composition:** pool already centered defects over any disjoint collection of ports. Restore counts and means before centering again after changing the grouping.
- **Scope:** in compact exact-score lifts the route reduces explicit repeated leaves at fixed alphabet; it is not a fixed-cap hardness theorem or the unrestricted Erdős #600 gap.

[Proof and exhaustive small replay](https://github.com/eliottcassidy2000/math/blob/ab471e8ee850cb9d02dd5271c6228586d5f2e7a4/research/erdos600_star_alphabet_low_multiplicity_moment_packing_20261214.md). Compare [guarded allocation](../concepts/guarded-ternary-allocation/README.md), [the erased-dyadic carry/borrow ledger](https://github.com/eliottcassidy2000/math/blob/a0dca28c7bb0eb0104a46f222d5192395a0fcb3d/05-knowledge/results/heraclitus_dyadic_erasure_prime_exponent_cap_zero_sum_digits_20261211.md), and [port Gram/Pell reciprocity](https://github.com/eliottcassidy2000/math/blob/a0dca28c7bb0eb0104a46f222d5192395a0fcb3d/05-knowledge/results/port_gram_tournament_pell_reciprocity_20261209.md). The shared principle is to keep the marks necessary for composing a nonnegative error, not to identify these carriers.

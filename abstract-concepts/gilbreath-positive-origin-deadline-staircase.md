# Positive origin scores give one deadline staircase

**ID:** gilbreath.positive-origin-deadline-staircase · **proved transfer and finite replication, no uniform deadline**.

The [right-band cost test](gilbreath-right-band-integer-toll-certificate.md) and the [one-sided origin lens](gilbreath-one-sided-cut-lens.md) use frozen integer sibling costs. A path that chooses a nonlarger parent pays at least its remaining score, so a positive-score path is uniquely determined by its destination. This makes the hot provenance forest an exact implementation of the positive threshold, not a surrogate. At fixed depth and origin, retain only the minimum right extension among its hot descendants. The minimum is monotone, and a jump gives a whole interval of new offset deadlines. [Proof and million-prefix replication](https://github.com/eliottcassidy2000/math/blob/ff2a448d4f8dfb34d093e2397d91204f23727e58/research/hardy_gilbreath_positive_path_origin_deadline_staircase_20261214.md).

**Next:** estimate the staircase at moving, not fixed, origins. A fixed-origin eventual deadline says nothing about a uniform bound as the starting gap and the target index grow.

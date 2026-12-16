# Binary compression preserving two marked marginals

When two nonzero signed tensors share an axis, select a singleton slice nonzero in both if it exists. Otherwise select one nonzero slice from each of their disjoint slice-supports. Keeping the selected slices as one binary label preserves both witnesses. Iterate over common axes, then compress private axes individually. Pushforward reduces coefficient mass and preserves every specified zero marginal.

The [two-generator Artin result](https://github.com/eliottcassidy2000/math/blob/fa63cfe74ec3ea37d208f84831b66b1e2519f08b/research/ramanujan-artin-two-generator-upset-exact-rank.md) applies this before a parity gauge, after which its support question becomes a row-plus-column matrix with both additive terms nonconstant. The exact rank is the sum of the two individual parity-box ranks minus the power of two for their overlap.

The two-witness argument is sharp as a general compression device: on three labels the signed rows e₁−e₂, e₂−e₃, e₃−e₁ cannot all survive any binary partition. They impose the same proper-color constraint as a triangle. This is not yet a lower bound for three-generator Artin realization, where witnesses and label choices can vary.

# Reduced divisor pairs and weighted collision budgets

When two divisor tags collide modulo a conductor coprime to both, first cancel their shared gcd. Bound the divisor count at the reduced pair scale **before** summing pairs. For composite padding this converts the asymptotic visible-slot constant from log 8 to log 5. Every prime exponent is assigned among the shared part, the two reduced slots, and the unused part. Weighting the larger reduced slot leads to the local bound (3+x)^e with x≈2 at the threshold. [Proof and scope](https://github.com/eliottcassidy2000/math/blob/e6589e21b98e5322c127f8dd2417afa15cc715a4/05-knowledge/results/littlewood_composite_padding_divisor_collision_weighted_bound_20261212.md).

A Vandermonde moment obstruction then gives finiteness of feasible small padding, without assuming that the composite moment matrix has full rank. The upper constant log 2 in the slot-growth model is not matched.

# Saturation congruence and tilted list cost

[Threshold saturated butterfly](https://github.com/eliottcassidy2000/each-problem/commit/3d6246d2d372694be4ac9acbd6a8cf9b35b6ee45): when all inputs are nonnegative, min(C,x+y) is a genuine associative quotient of addition. Exact threshold predicates survive every merge even though large totals collapse; signed cancellation breaks this property.

[Adaptive K-list critical mass](https://github.com/eliottcassidy2000/each-problem/commit/d87b6ca90e6b825af32e76f26cb0615e1057b677): the all-path squared-mass martingale gives the correct measure for resource accounting. A bounded list keeps at most 1−16^(-K) of critical mass; finite depth and single-word gain do not identify all-list mass.

[Terminal exponent budget](https://github.com/eliottcassidy2000/each-problem/commit/67cf5f801d63804373d4ef8366cb94ff37140d54): the cost of k retained last-exponent alternatives is at least k², so keeping error ε under the tilted measure requires quadratic log(1/ε) mean terminal budget. This is an information-cost theorem about a specified finite read, not a positive-integer well-foundedness theorem.

The shared mechanism is the difference between a sufficient predicate quotient and a mass-preserving compression. A saturation guard can preserve a monotone threshold exactly; aggressive branch truncation cannot preserve all critical mass because deleted literal addresses have nonzero charge. Pinned inspirations: [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1).

# Exact minimax value for two one-sided randomized physical square reads

Improve the [independent physical sampler](https://github.com/eliottcassidy2000/abstract-structures/blob/d8704ccd009643f8eb4a8fe61809a718c48d65c7/abstract-concepts/gilbreath-physical-ternary-randomized-square-test.md) by correlating its two probes. At depth r≥2, modulo 3 the maximum possible worst-case rejection probability on a bad input with **two** one-sided randomized physical square reads, adaptive or not, is
```
t_r = 4·3^(r−2)/(3^r−5).
```
It is 1 at r=2 and 6/11 at r=3. The same nonadaptive rule guarantees t_r at every power of 3, and is optimal at odd powers. This is a question about controlled chamber reads, not the frequencies of chambers on actual prime windows.

## Upper bound at three, including adaptive strategies

Write S=3^r. The yes inputs mod three are precisely zero and the four nonzero endpoint-axis vectors, by [the exact physical bank](https://github.com/eliottcassidy2000/math/blob/9545ec3ca89cc53037f5ad999dc30e658003a234/research/gilbreath_mod_three_exact_physical_chamber_read_budget_20261214.md). Their transcripts include (0,0) and (1,1) for every deterministic choice of genuine probes, since the endpoints of every probe are units. A one-sided strategy can reject only when the two readings differ. For uniform input in F₃^r the first response is 0 with probability 1/3 and 1 with probability 2/3. Conditional on each response, an independent second row has a uniform linear reading (hence square masses 1/3 and 2/3); a dependent row cannot disagree. Even choosing the second row according to the first square gives total rejection at most 4/9. No yes input is rejected, so the conditional average over the other S−5 inputs is at most (4/9)S/(S−5). The same holds for randomized mixtures, providing the worst-case upper bound.

## Achieve the bound by balancing two kinds of endpoints

For r≥3 start with the row (1,0,…,0,1). Use a second row with opposite endpoint ratio (reverse the last coefficient) with probability t_r. Otherwise keep the same endpoint ratio and change one interior coefficient from zero to one. Both pairs are independent. Apply a single uniformly random automorphism of F₃^r preserving both endpoint lines individually to the input coordinates of both forms, then compile the resulting two rows as actual chambers. The automorphism group acts transitively on inputs with nonzero interior projection (an arbitrary invertible interior map and endpoint shears are available), and on the four inputs living on both endpoint coordinates with no interior coordinates. It preserves which rows have nonzero endpoints and whether the pair has matching endpoint ratios.

On the four mixed-endpoint inputs, opposite ratios reject all four and matching ratios reject none. For a fixed independent pair the total number of disagreements is 4S/9, and yes inputs contribute none. Thus under the automorphism the disagreement probability on the remaining S−9 inputs is (4S/9−4t_r)/(S−9), equal to t_r. At r=2 there are only the four mixed-endpoint no inputs and the opposite-ratio pair is sufficient. This proves the exact minimax value even against adaptive strategies.

## The same rule at every higher precision

Factor out the common power of three from the input, reducing to a primitive vector and the effective square precision. If the reduction mod three is already bad, the lower bound follows from the previous part. Otherwise there is one unit endpoint. At the first nonzero off-endpoint digit, let y denote that vector of off-endpoint digits. Normalize both compiled rows to have coefficient +1 at the unit endpoint, which is exact integrally by the compiler and does not affect their squares. Their first potentially different square digit differs by a unit times the difference of these normalized rows applied to y modulo three.

If y is supported only at the other endpoint, the difference is nonzero precisely for opposite ratios, with probability t_r. If y has a nonzero interior projection, an opposite-ratio pair makes the difference uniform by the endpoint shears, so it is nonzero with probability 2/3. For a matching-ratio pair the difference is a uniformly transported nonzero linear form on the interior; at a nonzero interior vector its nonzero probability is 2·3^(r−3)/(3^(r−2)−1), at least 2/3. Hence the guarantee is at least t_r (for r≥3, t_r≤2/3). If no off-endpoint digit remains at the effective precision, every chamber agrees and the strategy accepts, as it must. At odd precision 3^(2b+1), scale arbitrary mod-three test vectors by 3^b. Their full squared readings are lifts of the two mod-three response values, so the same upper bound applies. No upper bound beyond this is claimed at even powers.

Repeated independent pairs amplify the guarantee while retaining one-sided error. Neither randomization over hypothesized chambers nor this minimax calculation supplies the chamber selected by the actual prime gaps.

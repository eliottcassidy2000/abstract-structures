# A shared Lucas cycle cut bank has a width gain even without balance

The [balanced-coordinate matching bound](https://github.com/eliottcassidy2000/math/blob/e058e990a8e9bcd68877e4e55c334a95f326b30f/research/lucas_cycle_balanced_width_gram_cut_bound_20261214.md) extends to arbitrary radius-zero Hamming panels without editing any data. Let N be even, let k_j be the minority count in coordinate j, and write M=Σ k_j>0 for the exact cycle median price. With k_* the largest minority count, the best **integral** cut price C satisfies

    C ≥ M − (Σ k_j² − k_*²)/N ≥ (M+k_*)/2 ≥ (1/2+1/(2m))M,

where m is the number of active coordinates. This is an additional bound; one can take its maximum with the uniform perfect-matching bound and the balanced Gram bound where applicable.

Proof: select a coordinate of minority size k_*. Put *all* its minority vertices on one side of a partition into two equally sized halves, padding that side arbitrarily with majority vertices. Match the halves by a uniformly random bijection. The selected bit contributes k_* to every matching, regardless of padding. For another bit j, let a,b be the minority counts in the two halves. Its expected contribution is a+b−4ab/N, since each minority–minority matched pair counts twice toward a+b and contributes zero distance. Because a+b=k_j, this is at least k_j−k_j²/N. Summing proves the first inequality; k_j≤N/2 proves the second. For a further deterministic correction, keep the same padded partition, calculate each actual signed imbalance a−b, and replace the first bound by
    
    M − (Σ_{j≠*} k_j²)/N + (Σ_{j≠*}(a_j−b_j)²)/N.

This is a single legitimate lottery of integral matchings. It is not a sum of incompatible optimum pairings. The padding can be chosen to maximize the correction. For example isolate the selected minority set and give each candidate pad vertex its sign vector on the other coordinates. Then the correction is a squared norm of the marked half imbalance, a Gram statistic on the named time labels. Each matched pair still pays the ordinary XOR word between its two times, as in the four-vertex pairing test.

The width-only constant is sharp where the balanced repeated-simplex examples exist. If at least two coordinates are active and any active bit is unbalanced, the first bound is strictly larger than (1/2+1/(2m))M: either k_*>M/m, or all active counts are equal to k_*<N/2 and the second inequality is strict. At width one the bound is exact (all minority vertices can be paired across), even without balance.

Finite replay checked the first numerical bound for 815 nonconstant N=4 panels through width four, translating one word to zero and sorting the other three. In 757 it improves strictly over (M+k_*)/2 before integer rounding. This is an all-panel symbolic result at radius zero, not a lower bound for a growing Gilbreath collar or a claim about prime signs.

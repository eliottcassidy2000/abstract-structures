# Exact feedback savings for one decisive inverse-Pascal coordinate

[The raw-driver pullback](https://github.com/eliottcassidy2000/math/blob/f09b0d0486f6e500fcfab75405b05f50a16105ae/research/littlewood-gilbreath-source-fault-threshold-and-rule90-pullback.md) shows why a large parity reserve does not certify robustness to a single fault *before* Rule 90. Here the target is instead a named raw coefficient, and the faults affect the comparison reports only. The [reserve decision](https://github.com/eliottcassidy2000/abstract-structures/blob/bab8dd2c8be0ab3c91573f7f7f67c179656e57e5/abstract-concepts/gilbreath-source-fault-adaptivity-no-saving.md) and [Petersen feedback](https://github.com/eliottcassidy2000/math/blob/801bbe2ba9cf9c9a5ab44d9ad169bb7f4c85e777/research/project-zeros-petersen-redesigned-local-fault-observer.md) motivate pricing both kinds of watcher.

For an arbitrary binary word, let the target be XOR on a prescribed set S of 2N>0 named sites, with even cardinality in every residue class. Query XORs of any two sites in the same class. Physical repeats are independent. Correcting t wrong and e erased reports takes exactly

    fixed:      N(2t+e+1)
    adaptive:   N(t+1)+t+e.

If a class instead contains odd |S∩class|, the target is invisible even with all clean reads: complement that class. Feedback can help for the visible coordinate even though it cannot shorten the surplus-reserve decision. The two tasks quantify over different target predicates.

## Proof

For a fixed bank, changing only one site of S changes the target; at least 2t+e+1 reports must touch each such site. Each report touches at most two, proving the fixed cost. Match S within each class and read each matched pair 2t+e+1 times for equality.

For an adaptive lower bound, pad to worst-case depth M. Erase the first e queries and answer truthfully from any word until the last t queries (truncate stages to available length). If M<N(t+1)+t+e, some site of S was touched in at most t nonerased prefix reports, by counting touches. Now change just that site to obtain an alternate word with opposite target. It can explain the public prefix using at most t wrong reports. Follow its predictions for the last ≤t answers. The original word can explain these with at most t wrong reports because it used none in the prefix. Both worlds explain the same adaptive transcript.

For equality, choose the within-class matching. With r wrong reports still available, read the next matched pair until either bit has occurred r+1 times, ignoring erasures. This answer is correct. Every disagreeing response was a known wrong report, so debit it from the remaining budget. Across all pairs there are at most N(t+1) correct answers counted and at most t wrong answers, plus at most e erasures. XOR the recovered pair values.

## Rule 90 consequence

In a dyadic block, y_i= XOR_{j⊆i} a_j is the invertible Boolean zeta transform over F₂ and its own inverse. For the target a_j the sites S are all submasks of j. If a residue class is the low ℓ digits, the coefficient is visible precisely when j has at least one set bit above those digits: every nonempty intersection then has 2^u sites, with u the number of high set bits. Set N=2^(popcount(j)−1) in the formulas above. For j=127 and ℓ<7 this means 64 clean reports, 192 fixed versus 129 adaptive with one wrong report, and 256 fixed versus 130 adaptive with an additional erasure. Since the transform is invertible the arbitrary-word lower bound applies to this dyadic model exactly. It neither assumes the raw drivers arise from consecutive primes nor resolves the actual integer Gilbreath wall.


## Adjacent-only readers pay exactly the lowest remaining bit

If only neighboring sites within each class may be compared, put q=j>>ℓ and assume q>0. In each used class list the submasks of q in increasing order; pair successive entries in this list. In every such pair the upper indices differ by the lowest set bit w=q&−q, because adding that bit takes a submask without it to the next submask. Each pair expands as the XOR of its w consecutive comparisons in the class, and these path intervals are disjoint. Hence the target is the XOR of exactly K=Nw adjacent-comparison bits.

Adjacent comparison bits on a union of paths can be assigned independently by choosing a starting bit and integrating edge reports. Thus the fixed and adaptive formulas hold verbatim with N replaced by K: the exact fixed lower bound counts copies of each of the K decisive edges; the adaptive lower bound changes the first under-probed decisive edge on the honest prefix. The same sequential repetition construction attains both and proves no additional distance parameter is hidden. The count K is for arbitrary measured parity words, not a promise about prime tapes.

At ℓ=0, addressing 127 needs 64 clean reports either way; addressing 128 needs only one unrestricted comparison but 128 adjacent ones. With one wrong report the two adaptive costs at address 128 are three and 257 respectively. This contrasts the [adjacent certificate for a reserve predicate](https://github.com/eliottcassidy2000/math/blob/9a0475dd76042ac409926083b92773ab5646654e/research/gilbreath-opposite-only-adjacent-certificate-all-fault-budgets.md): the price here is the precise address of a raw coefficient, not the width to find enough parity disagreements.

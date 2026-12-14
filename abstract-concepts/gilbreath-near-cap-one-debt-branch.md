# A near-cap Gilbreath apex has one debt path

Companion to [the top-cap one-mark rectangle](gilbreath-top-cap-one-low-mark-rectangle.md) and [the exact endpoint-pulse debt](gilbreath-endpoint-pulse-exact-debt.md). For a depth-d absolute-difference cone of integer inputs in [0,M], the top M−s layers admit a sparse marked description whether or not the pulse is at an endpoint.

At each step from the apex choose its larger parent, and record the value of the other parent as a toll. If the apex is positive, its larger parent is unique, and its height is at least the child's. Iterating to a leaf x, write the successive tolls as t_1,...,t_d. Then the exact identity is

    M−apex = (M−x)+sum_j t_j.

This uses the actual losing siblings, which can overlap heavily; it does not treat their leaves as independent. It follows that apex ≥ M−s>0 implies at most s nonzero tolls plus leaf defect, counted with multiplicity. In particular an apex M−1 is either a leaf M−1 transported along zero siblings or an M leaf with exactly one sibling of height 1 and all other siblings zero. Conversely a marked path with that ledger is its own verification: the leaf minus the cumulative tolls at each step stays positive, so the stated parent is the winner at every step.

The most economical forward data to check is the direction word, the named leaf, and the sparse nonzero toll ledger. This extends the endpoint linear budget to a changing path, and the exactly saturated case is the all-zero ledger. To transfer to primes one still needs joint restrictions on those overlapping sibling cones. In particular a zero sibling is not a string of zero prime gaps. This is a local identity, not a near-cap prime deadline.


## The path and tolls determine the input parity, without the heights

List the winner path from the elected leaf upward. Each step grows the current winning cone by adding one new extreme leaf. The losing sibling cone contains that new leaf plus only previously included leaves. Modulo 2, absolute differences are Lucas/Pascal linear, and the coefficient of the new extreme leaf is 1. Thus that sibling's toll parity, together with the already reconstructed leaves, determines the next new leaf by XOR. Start with the parity of x and repeat. This is a bijective linear triangular address for each fixed path: every parity tape determines and is determined by the leaf parity and the d sibling parities. It does not assert that the prescribed path actually wins for every lift of a parity tape.

Consequently, for a **fixed path and fixed apex** M−s>0, the number of possible initial parity words is at most Σ_(j=0)^s binom(d,j). The number of odd tolls is at most s, and once their positions are chosen the leaf parity is forced by the apex parity and the toll sum. This is a polynomial budget in d for fixed s, but the winner path can vary, so one cannot apply the count unconditionally across paths. With zero debt the only possible tape at each path is the unique Pascal parity tape corresponding to all zero siblings.

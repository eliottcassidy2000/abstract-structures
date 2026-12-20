# Four-color ring: optimal limiting cost of exact adaptive refinement

**Exact finite readout model.** Use the initial split P={1,4}, N={0,2} of the [S4 ring](gilbreath-s4-ring-exact-tv-one-bit.md). The entire initial tape is free in the refinement budget; a query reveals the true value at one site. To attain full TV, output the full likelihood's sign (ties arbitrary). Equivalently correct the binary-only decision on the two strict exception families:
A: no 2, exactly one 1, an even number of 0s;
B: one 2, no 1s, at least one 0.

The minimum expected number of extra queries under independence is **9/8 + O((2/3)^m)**. Under the ring law it is also 9/8+o(1). Exact full-TV refinement takes m extra queries in the worst case for every m>=4.

## Upper bound
Let p and n count P and N (p+n=m). When p>=2, A is impossible. When also n>=2, read P sites until the first 1 or exhaustion. A 1 rules out B; on exhaustion read N until the second 2 or exhaustion. Under independence, conditional on the tape, a P site is 1 with probability 8/9 and an N site is 2 with probability 2/5. Thus the first stage costs at most 9/8 in expectation, and the second at most 5*9^(-p). Since E[9^(-p)]=(2/3)^m, this is the claimed upper bound. If p<=1, read everything; its cost is at most m*[(5/8)^m+m*(3/8)*(5/8)^(m-1)] = O((2/3)^m). If p>=2 but n<=1, neither exception is feasible and no query is needed.

## Matching lower bound
Consider a tape with p,n>=2, and the adaptive branch where every queried P is 4 and every queried N is 0. For each t up to min(p,n-1), after t such replies there is an unqueried N site. The same replies have two completions: all P are 4 and all N 0, or exactly one of the unqueried N sites is 2. These have strictly opposite full likelihood decisions. Thus the algorithm must continue on this branch. Each reply on the branch has conditional probability at least 1/9, independently of query choice. Summing the tail of the query count yields the lower bound (9/8)*(1-9^(-min(p,n-1))) (in fact one extra tail term is available). Average it using 9^(-min(p,n-1)) <= 9^(-p)+9*9^(-n), with expectations (2/3)^m and 9*(4/9)^m. Tapes excluded by p,n>=2 have probability O((2/3)^m). Randomization does not evade a strict opposite-decision pair. The ring and independent expected costs differ by at most m times their full-count TV, which decays exponentially.

For the worst case, choose p,n>=2 and an input of type B. Changing any one subtype while keeping its initial bit flips the strict answer, so every site must be refined on that input. This differs from the [S3 parity-first scheme](https://github.com/eliottcassidy2000/math/blob/2be0e8eea989b49d36b6e34ccfca6263e373b224/research/cauchy-gilbreath-s3-parity-first-adaptive-refinement.md): the S3 gate opens on a rare initial word; in S4, typically every initial tape leaves exception B possible. Exponentially small TV loss need not imply exponentially small exact refinement cost.

This concerns only a palette experiment; it places no constraint on consecutive prime gaps.

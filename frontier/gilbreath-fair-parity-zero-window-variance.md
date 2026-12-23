# Fair parity triangles: exact variance and a bounded extreme-window scale

Let the top row consist of N independent fair bits, and put the XOR of each pair of adjacent bits below it. Let Z count all length-L all-zero windows, across all rows, and write p=2^(-L), B(t)=binom(t+2,2) for t>=0 and zero otherwise. Then exactly

    E Z = B(N-L)p
    Var Z = B(N-L)p(1-p)
          + sum_{d=1}^{L-1} 6d B(N-L-d) [p 2^(-d) - p^2].

Proof. A window at position i and row r spans the F2 polynomials X^i(1+X)^r times all polynomials of degree <L. A vector in its intersection with another such space is divisible by the least common multiple of the two prefactors, and its degree is bounded by the smaller window degree limit. For offset (a,b) the resulting intersection dimension is max(0,L-d), where d=max(|a|,|b|,|a+b|). The joint zero probability is thus 2^(-2L+max(0,L-d)). This is exact regardless of binary carries in either row index. The start constraints for the first window are i>=max(0,-a), r>=max(0,-b), and i+r<=N-L-max(0,a+b). Subtracting the lower bounds costs precisely d. Thus there are B(N-L-d) ordered pairs at this offset. There are 6d offsets on shell d>=1: the hexagonal shell has six sides of d lattice steps each. Summing covariances proves the formula.

The variance is <=13 E Z since sum_{d>=1} 6d/2^d=12. If L tends to infinity with L=o(N), the variance-to-mean ratio tends to 13 by dominated convergence (in particular at L=2 log_2(N)+O(1)). Thus simple independent-window counting has the mean right but misses a persistent factor thirteen in the variance.

Write M_N for the longest all-zero window. At upper threshold L=ceil(2 log_2 N+u), the union bound gives P(M_N>=L)<=B(N-L)2^(-L). At lower threshold L=floor(2 log_2 N-u), Chebyshev gives P(M_N<L)<=13/[B(N-L)2^(-L)]. For fixed u>=0 these upper bounds have limsups at most 2^(-u)/2 and 26*2^(-u), respectively. In particular M_N=2 log_2 N+O_P(1), with no log-log loss. This is not a limiting distribution or a proof for primes.

Direct enumeration of every input and all lengths for 1<=N<=9 reproduces all 45 mean/variance pairs. The three structural parallels are the ternary address of a Rule-90 cone (polynomial representation), the Eisenstein norm shells in the octahedral collision problem (six-neighbor lattice), and the unit-slope staircase count (boundaries cost an exact triangular number of placements). The limit is solely a fair-iid null model for the normalized half-gap parity.

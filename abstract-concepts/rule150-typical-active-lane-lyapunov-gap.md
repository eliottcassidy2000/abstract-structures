# Typical Rule 150 spectral activity grows strictly slower than its Fibonacci mean

For a singleton, sample the distance X_n uniformly in [2^(n−1),2^n) and let M_(X_n) be the number of active Rule 150 lanes. There is a constant γ such that

    log M_(X_n) / n → γ       in probability,
    γ ≤ log φ − 1/80000 < log φ.

In the coupling that starts with binary digit 1 and appends independent fair bits, the convergence is almost sure. The same in-probability limit holds on [0,2^n) (define the log at zero arbitrarily), because leading-zero length is tight. This is an explicit typical-versus-mean gap, complementing the [Fibonacci first moment and cubic second moment](https://github.com/eliottcassidy2000/abstract-structures/blob/36b52f1a87d6eb835ead95e70f8635e92ba9615d/abstract-concepts/rule150-fixed-column-activity-fibonacci-covariance.md). The bound is not intended as a sharp numerical estimate of γ.

## The Lyapunov exponent is also the chosen coordinate's exponent

Use the three positive coordinates v=(A,B,C) of that note, with initial (1,2,1) at the first digit 1. The zero and one matrices are M₀v=(2A,C,A+B) and M₁v=(C,2B,A+B). By [Kingman's subadditive ergodic theorem](https://academic.oup.com/jrsssb/article/30/3/499/7026968), the log norm of their fair i.i.d. product divided by its length tends almost surely to a constant γ. Multiplying a nonnegative matrix by the fixed strictly positive initial vector gives a norm within fixed factors of the matrix norm (use the sum of its entries).

The digit word 01001, in order of application, has strictly positive product

    [[4,2,1], [2,2,4], [5,5,2]].

Thus immediately after such a word each coordinate is bounded below by a fixed fraction of the sum. Test it on aligned blocks of size five: the independent chance of the word is 1/32, and the probability that the last c log n such blocks contain none is summable for large enough c. Almost surely the final gap since the last good block is O(log n). Each individual matrix preserves or raises the minimum coordinate, and its norm grows by at most a fixed factor. Hence the final A coordinate differs from the norm by at most a polynomial factor, giving the same γ. In the uniform half-open bank [0,2^n), omitting the random initial zero block simply changes the effective input length by a tight random number.

## A strict and quantitative Jensen loss

Put ℓ(v)=A+B+(φ−1)C. The two one-step ratios are exactly

    ℓ(M₀v)/ℓ(v)=φ+(A−B)/ℓ(v),
    ℓ(M₁v)/ℓ(v)=φ−(A−B)/ℓ(v).

Their arithmetic average is always φ, but the conditional mean logarithmic gain falls below log φ by at least ((A−B)/ℓ(v))²/(2φ²), from log(1−x²)≤−x². A vector with A=B may hide that loss for one step, but not for three. Along the prefixes of lengths 0,1,2 consisting only of zeros, the unnormalized differences are A−B, 2A−C, and 3A−B. When ℓ(v)=1 at the start, at least one of these three differences has absolute value ≥1/5: if all are at most ε, then A≤ε, B≤2ε, C≤3ε, and 1≤(3+3(φ−1))ε<5ε. At each indicated node ℓ has grown by at most (φ+1)²<7, so the normalized difference there is at least 1/35. The probability of reaching that node is at least 1/4. The expected log gain per three inputs is therefore at most 3 log φ−1/(8·35²·φ²) for every starting vector.

Iterate this bound and use the almost sure exponent and bounded per-step logarithmic ratios (in [φ−1,φ+1]) to pass to the expectation of the limit. This gives γ≤log φ−1/(24·35²·φ²)≤log φ−1/80000. The gap counts multiplicative fluctuations across public additive-column distances; it does not address nonlinear center-column prediction.

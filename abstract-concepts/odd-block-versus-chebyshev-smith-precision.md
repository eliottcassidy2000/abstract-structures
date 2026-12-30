# Two triangular changes of observer: odd-block cards and the price of a Chebyshev cutoff

**Question.** If one can read the first d+1 transformed coefficients, does one have the first d+1 original coefficients at the same precision? With exact rational arithmetic both transforms below are invertible. At a fixed binary precision they behave very differently.

## Unit diagonal from complements

In the [odd-card response expansion](https://github.com/eliottcassidy2000/each-problem/commit/b0f7ca759cf0f457aab886ad7cab01b1a5e753d9) fix ε=0 or 1. For each i=0,…,d choose any actual complement of size 2i+ε. At row i and column j sum the products of odd-card Hamilton counts over partitions into 2j+ε odd blocks. The empty partition contributes one on the empty card. The matrix is lower triangular with diagonal 1: the top partition has only singletons. It is invertible over the integers and every residue ring, with no requirement that different rows come from the same tournament. This accounts for the survival of a first differing derivative multiplier on the associated small complement.

## Nonunit diagonal from a real cutoff

In the [single-depth Collatz moment test](https://github.com/eliottcassidy2000/each-problem/blob/37200da9f2f3b853b2e8499270bae4a8cde5e9b0/collatz/single-depth-cycle-moments-and-heptagon-occupation.md) set u=Z/a and Q_i(u)=(1+T_i(2u−1))/2, where T_i is the first-kind Chebyshev polynomial. Then Q₀=1. The integral transform from raw moments in u to the Q_i integrals, 0≤i≤d, has **exact Smith diagonal**

    1, 1, 4, 16, …, 4^(d−1)     (d≥1).

Indeed Q₁=u and Q_{i+1}=(4u−2)Q_i−Q_{i−1}+2−2u for i≥1. Thus the coefficient of u^j, j≥1, is divisible by 4^(j−1): multiplying by 4u advances this divisibility by one place, and the inhomogeneous term has degree one. The leading coefficient is exactly 4^(i−1) for i≥1. Divide each column by its stated factor; the remaining integral matrix is unit lower triangular. This is a Smith factorization, not just a determinant calculation.

So if one has the whole list of transformed values modulo 2^s, then after a reversible row change one has the constant moment to s bits and each moment j≥1 to exactly max(0,s−2j+2) bits on arbitrary integral input vectors. In particular mod four the whole transformed list only reads mass and first moment. On the unscaled raw Z moments the same result holds over the 2-adic integers for a=9/29, since this is a unit. Do not infer that an actual orbit histogram has integral dyadic moments: the source weights 1/x need not be integral at two. Denominators must be cleared before using this precision comparison, and the moment-test lower witnesses are relaxed measures, not orbit data.

This distinguishes **the number of marks** from **the precision of those marks**. A polynomial optimized for separation over an interval can erase higher binary information even if every degree is retained. No equivalence of the underlying mathematical problems is claimed.

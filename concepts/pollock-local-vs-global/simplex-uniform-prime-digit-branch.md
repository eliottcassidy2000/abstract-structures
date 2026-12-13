# Every simplex rank is a ternary clock on a marked branch

Start from the [Pollock local-density card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/pollock-local-vs-global/README.md) and the tetrahedral digit selector in the seminar. The all-rank version is exact, and separates rank d from the length of the ternary address carried by it.

Let p be any prime, let d≥1, put R=floor(log_p d), and choose j₀ in 1,…,d divisible by p^R. Define S_d(x)=binom(x+d,d) and restrict to the branch
    
    x=−j₀+p^(R+1)u.

There is a unit C in Z_p and a polynomial U in Z_p[u], U≡1 mod p, such that
    
    S_d(x)=p C u U(u).
    
Indeed factor the numerator as ∏_(j=1..d)(x+j). Its j₀ factor is p^(R+1)u. For every other j, the difference j−j₀ has valuation ≤R; therefore its shifted factor is (j−j₀) times (1 + p^(R+1)/(j−j₀)·u). The unshifted product divided by d! is (−1)^(j₀−1)/(j₀·binom(d,j₀)). The binomial coefficient is a p-adic unit by Lucas: j₀ has just its top nonzero digit and that digit is at most the top digit of d. Thus the total scalar has valuation exactly one, and the remaining product is the indicated U. Consequently S_d(x)/p is a bijective isometry Z_p→Z_p on the marked branch: C u U(u) is an invertible linear term modulo p, and all nonlinear corrections are p times an integral polynomial. Solve any next output digit by a unique next input digit, inductively.

In base 3, ranks 2,3,6,18,36 use prefix lengths R+1 of 1,2,2,3,4 respectively. So each is a full ternary carry clock after a finite marked prefix, not necessarily after the same number of digits. The familiar tetrahedral chart fixing the first ternary digit is a different normalization where the denominator factor is canceled in a larger branch. The uniform branch here always produces exactly the output class 0 mod p. Positive representatives of arbitrarily large size exist for each finite digit address. This does not bound their least sizes and does not show all integers occur in bounded sums of simplex or solid numbers.

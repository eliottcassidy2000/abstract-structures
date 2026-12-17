# A prime-free large-divisor criterion for every fixed Hardy–Littlewood pattern

The [determinant-two switch](https://github.com/eliottcassidy2000/math/blob/1818afa771ead69e3c927bed929d6ea37a9ad0cf/research/hardy-littlewood-deficit-selberg-determinant-two-mobius-rays.md) eliminates both prime weights for the twin board. The construction extends to every fixed admissible tuple. The key is to keep an ordered factor for each named position and to sieve away the finitely many primes where positions could share factors.

Let H={h_1,…,h_k} consist of distinct fixed nonnegative shifts, k≥2, and P(t)=∏(t+h_i). Write ν_p for its root count modulo p and S(H)=∏(1−ν_p/p)/(1−1/p)^k. Let W be the product of all primes at most k and all primes dividing some nonzero shift difference. Set D=floor(X/log^B X) with fixed B>2k+2. Define R_H by summing
     
    μ(a_1)⋯μ(a_k) log^k(u_1⋯u_k)

over ordered positive integers a_i,u_i with a_i u_i=n+h_i for a common X<n≤2X, gcd(P(n),W)=1 and ∏ a_i>D. No prime condition is imposed inside this sum. Then unconditionally

    sum_(X<n≤2X) ∏_i Λ(n+h_i) = S(H) X + R_H(X)/k! + o_H(X).

In particular the Hardy–Littlewood main term for any one pattern is equivalent to R_H=o(X). In the language of the tournament score compiler, its unweighted pattern discrepancy has subquadratic triangle deficit exactly when this signed, ordered factorization remainder is o(X). The proof evaluates the small side; it does not bound R_H.

## Selection by the generalized von Mangoldt function

Put Λ_k=μ*log^k. For M=P(n) coprime to W, the factors n+h_i are pairwise coprime and greater than one. On such M, Λ_k(M)=k!∏Λ(n+h_i). To see this, expand ζ(s+z)/ζ(s) in z. Its series is Σ_M M^−s Σ_(d|M) μ(d)(M/d)^−z, whose kth derivative is (−1)^k Λ_k(M). Its logarithm has a prime-power Dirichlet series, with no constant in z and first derivative −Λ. The coefficient of M has support in at least k distinct primes, because the k factors are pairwise coprime and >1. Thus only the kth power of the linear term of the logarithm can contribute at order k. It contributes precisely the k! orders of prime-power factors when each factor is a prime power, and zero otherwise. Removing the n for which gcd(P(n),W)>1 from the original Λ product loses O_H(log^(k+1) X): a nonzero term then has one fixed small prime power as a coordinate.

## The entire small side is elementary CRT plus the classical Möbius estimate

For squarefree d coprime to W, P(n)≡0 mod d has k^ω(d) roots. The restriction modulo W has density A_W=∏_(p|W)(1−ν_p/p). CRT and partial summation give the small contribution to ΣΛ_k(P(n)) as

    A_W integral_X^(2X) sum_(d≤D,(d,W)=1) μ(d) k^ω(d)/d (log P(t)−log d)^k dt
    + O_H(D log^(2k−1) X).

Indeed each residue costs O_H(log^k X) in the floor and integral error, and sum_(d≤D) k^ω(d)≪_k D(log X)^(k−1) on squarefree d, by the k-fold divisor count. The letter k here is fixed. The series of the coefficient before log moments is ζ(1+s)^−k H_W(s), where

    H_W(s)=∏_(p|W)(1−p^(−1−s))^−k
            ∏_(p∤W) (1−k p^(−1−s))/(1−p^(−1−s))^k.

The second product has an absolutely convergent Dirichlet series in Re s>−1/2; the first is finite and convergent there. We have A_W H_W(0)=S(H). The first k−1 derivatives at zero vanish and the kth is k!H_W(0), with the zeroth derivative vanishing too.

For ordinary cutoff sums rather than formal derivatives, use the classical bound Σ_(n≤x) μ(n) ≪_A x/log^A(2x). For a k-fold convolution, partition products ≤x into the box with all k factors ≤x^(1/k) and the regions where a specified factor is the first one larger than x^(1/k). In each latter region sum that factor first, over an interval whose endpoints are ≥x^(1/k) or which is empty. This saves any desired log power after the other k−1 harmonic sums. In the box the contribution is the kth power of the short Möbius sum. Partial summation therefore gives convergence of the log moments to the derivatives above, with tails saving any fixed log power. Convolving with the absolute-strip coefficients of H_W preserves these savings (split convolution factors at sqrt(D)). Thus the small side is k! S(H) X + o(X). No progressions with prime weights are needed.

Finally the large divisors split uniquely as d=∏a_i across the pairwise-coprime factors, with exactly the displayed weight and determinant relations a_j u_j−a_i u_i=h_j−h_i. This proves the statement. Prime powers can be removed and the usual unweighted main term recovered by partial summation: at most O_H(sqrt(X) log X) starts involve a higher prime power, and each product has weight O(log^k X). Fixed shift classes that are locally inadmissible have only the fixed-prime-power exceptions and are not needed here.

In contrast to the [independent gap couplings](https://github.com/eliottcassidy2000/abstract-structures/blob/135a98e9873b5f5100413d633bd9f402dafa3246/research/hardy-littlewood-finite-gap-bank-independent-couplings.md), this reduction uses exact multiplicativity and keeps every factor attached to its named shift. It isolates a parity-sensitive arithmetic problem untouched by the unmarked moment countermodels.

# A power-saving synchronization loss in the Pell lower bound for Erdős #367 and #935

There are absolute constants δ>0 and C such that on an unbounded sequence of n,
    
    B₂(n) B₂(n+1) B₂(n+2)
       ≥ n² (log n)² exp(−C (log log n)^(1−δ)).

Here B₂ retains the complete prime powers of exponent at least two. This improves the quantified error in the [nearly squared-logarithm Pell lower bound](https://github.com/eliottcassidy2000/math/blob/4ae998b6dcaafe081d56cbaf3bd011bbd7890e0b/research/erdos-367-935-pell-logarithm-squared-lcm-lower-bound.md). The same inequality holds for the powerful part of the whole triple, and hence for any fixed longer block by monotonicity. This is a lower construction, not a proof of the pointwise upper conjectures.

## Drop the clocks with a large collateral prime

Take θ=1−δ with δ>0 a sufficiently small **fixed** constant, and set P to be the primes p≤X in the class 5 mod 8 for which (p+1)/2 has no prime factor larger than X^θ. We show |P|≫X/log X, even though the retained lcm has sublinear logarithm.

For each discarded prime there is a prime q>X^θ with p=2a q−1, where 1≤a≪X^δ. For a fixed a the [standard two-linear-form upper-bound sieve](https://ford126.web.illinois.edu/sieve2023.pdf#page=19), applied to q and 2a q−1, bounds the count by
    
    C₀ (X/a) (log X)^(−2) w(a),
    w(a)=∏_(ℓ|a, ℓ>2) (1+1/(ℓ−2)).

The bound is uniform for δ≤1/4: both forms are larger than the sieve cutoff, the interval length is ≍X/a with log(X/a)≥(3/4)log X up to a constant, and the divisor-counting error is bounded by 2^ω(d). The root count at any odd ℓ is two except when ℓ|a, when there is just one. Those are precisely the correction factors shown, with a fixed constant absorbing the factor at 2 and the fixed two-form Euler product.

Expand w(a)=Σ_(d|a)u(d), where u is supported on squarefree odd d and u(ℓ)=1/(ℓ−2). Because Σ u(d)/d converges, Σ_(a≤Y)w(a)/a≪1+log Y. Summing the sieve over a gives O(δ X/log X + X/log²X), with an absolute implied constant independent of δ≤1/4. Choose δ small enough that fewer than half of the primes supplied by the prime number theorem in the class 5 mod 8 are discarded. Deleting the very small primes if necessary shows that R=∏_(p∈P)p satisfies log R≍X.

## Transfer to an actual Pell index

Put h_p=(p+1)/2, H=lcm_(p∈P) h_p, and L=lcm_(p∈P)(p h_p). Every prime factor of H is ≤X^θ. The first powers cost O(X^θ) by the elementary Chebyshev bound; the higher powers together cost O(√X log X). Hence
    
    0 ≤ log L−log R ≤ log H ≪ X^θ.

As in the linked Pell proof, α=3+√8 has α^(p h_p)≡−1 mod p² in the corresponding quadratic ring for each selected p, both p and h_p are odd, and each p h_p divides L with odd quotient. Take j=(L−1)/2, define x_j+y_j√8=α^j, and let n=8 y_j². Then n+1=x_j² and p² divides n+2 for every p∈P. Thus B₂(n)B₂(n+1)B₂(n+2)≥n(n+1) R². The Pell size gives log log n=log L+O(1)≍X. Substituting the synchronization bound gives the stated estimate.

The new move is pruning the prime bank before forming the lcm. The earlier argument with all p≤X only bounded the collateral cost by o(X); it is enough here to keep a fixed positive proportion of the primes, and the upper-bound sieve pays for dropping those with nonsmooth marks. No conjecture about prime pairs, abc, or the existence of additional Pell branches is used.

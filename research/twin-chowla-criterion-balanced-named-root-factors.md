# The Chowla input can be restricted to roots with two short named factors

The [root-conditioned Chowla implication](https://github.com/eliottcassidy2000/math/blob/795ad775e74b64bda13b8f2ffb7cdfef1b55d1ed/research/hardy-littlewood-twin-deficit-from-root-conditioned-chowla-level.md) assumes cancellation for all root classes at a level above 37/38. The two inversions in the proof in fact retain a factorization of each modulus *determined by the root*. This lets us require no estimate at all on many of those roots, and no estimate at a modulus with a prime factor above the square-root scale plus slack.

Fix numbers θ>37/38 and κ>0, with θ<1. In addition to Dirichlet GRH, assume the following estimate, for all J>0:
     
    Σ_(odd q≤X^θ) max_(eligible r mod q) max_(X≤t≤2X)
       |Σ_(X<n≤t, n odd, n≡r mod q) λ(n)λ(n+2)|
       ≪_(J,θ,κ) X/log^J X .

Here a maximum over the empty set is zero. A residue r is eligible exactly when q divides r(r+2) and
     
    q_0 = gcd(q,r) ≤ X^(1/2+κ),   q_2 = gcd(q,r+2) ≤ X^(1/2+κ).

The residue label is essential: q=q_0 q_2 with coprime factors because q is odd. The bound is **sufficient for the entire Hardy–Littlewood twin asymptotic**, hence a subquadratic triangle deficit. It is not proved here. For q near X^θ each eligible factor is also at least q/X^(1/2+κ); this is much more restrictive than asking about every polynomial root, and omits all prime moduli above X^(1/2+κ).

## Proof: split before applying the squarefree gate

Use the [GRH thin-shore estimate](https://github.com/eliottcassidy2000/math/blob/188ae399d082f1ea714e0ff162d9076e9eff38cf/research/hardy-littlewood-deficit-modular-inverse-discrepancy.md) with a fixed δ<κ/4, and the [paired full-product cutoff](https://github.com/eliottcassidy2000/math/blob/bf5335fb501df21b391aaf0c509b6c3f52558be3/research/hardy-littlewood-inverse-paired-endpoint-frequency-gain.md) with r_*<39/38 so close that 2−r_*<θ. One may impose both simultaneously in the signed large-divisor sum: the discarded sets are the product sector and the thin-divisor sector restricted to the complementary product range, and both estimates are uniform in the hard product cutoffs. The continuous contribution on the restricted boxes is negligible by the same largest-variable Möbius argument.

Write n=a u, n+2=b v, retaining a,b>X^(1/2−δ) and ab>X^r_*. Then u,v≤3X^(1/2+δ), uv≪X^(2−r_*), and u,v are coprime. The exact signed weight becomes
     
    λ(n)λ(n+2) λ(uv) log²(uv) · μ²(n/u) μ²((n+2)/v).

Expand the two squarefree indicators into square divisors e_0² | n/u and e_2² | (n+2)/v. Truncate at e_0e_2≤log^K X. This is the same expansion as in the original criterion: the factors n and n+2 are coprime, so a square divisor decomposes uniquely into the two named factors. The same divisor-moment argument drops the tail with arbitrary log savings. Explicitly a discarded start has a square factor f² in one coordinate with f>log^(K/2)X, a set of O(X/log^(K/2)X+sqrt X) starts. The per-start envelope is O(τ(n(n+2))² log² X); Cauchy–Schwarz and fixed divisor moments finish after increasing K.

The surviving modulus is q=(u e_0²)(v e_2²). If the two factors are not coprime there is no admissible odd start. The root is n≡0 mod u e_0² and n≡−2 mod v e_2², so q_0=u e_0² and q_2=v e_2² exactly. These factors are each ≤3X^(1/2+δ) log^(2K)X≤X^(1/2+κ) for large X. Also q≪X^(2−r_*) log^(2K) X≤X^θ. The lower bounds on the original a,b and ab translate to lower cuts on n, since n/u,(n+2)/v and their product increase with n. Therefore the retained inner sums are bounded by twice the displayed maximal discrepancy. For each q the factorizations and square divisors multiplicity costs at most τ(q)^3, enough since any fixed power of τ has a polylogarithmic harmonic moment. In detail Cauchy–Schwarz with the trivial discrepancy ≪X/q gives any desired log saving after choosing J large. This proves the estimate for the remaining determinant sum.

Under GRH, the exact root labels, not just smoothness of q, make the required Chowla family smaller.

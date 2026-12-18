# One marked center, one divisor switch: below square-root moduli and at most three prime forms

Combine the [one-mark equivalence](https://github.com/eliottcassidy2000/math/blob/77d61ab3255ef54a323e3265db26edf8fa24e48a/research/armstrong-carry-middle-prime-band-twin-deficit.md) and the [independent switch for two marks](https://github.com/eliottcassidy2000/math/blob/81234f4c4a6d559a91a60658cb40c5bd7184ea36/research/hardy-littlewood-twin-radix-independent-divisor-switch.md). The one-center version has no four-form sector. Here are the exact reduction, error budget, and the separate leading constants of the two model sectors.

Let A(X) count twin starts n≤X, L=log X, T=sqrt(X) exp(−sqrt(L)), U=sqrt(X) exp(sqrt(L)). Define

    B_−(X)=Σ_(5≤ℓ≤T prime) log ℓ · #{n≤X : n,n+2 prime, ℓ|n+1},
    B_+(X)=Σ_(1≤a≤(X+1)/U) Σ_(U<q≤(X+1)/a)
                  log q · [q, aq−1, aq+1 all prime].

Then unconditionally
     
    A(X)L = B_−(X)+B_+(X) + O(X/L^(3/2)).

Consequently the Hardy–Littlewood twin asymptotic (and the archived subquadratic triangle-deficit bound) is equivalent to a single pooled estimate B_−+B_+ ~ s₂ X/L. In the lower sector only the two twin forms are tested after fixing the small prime radix. In the switched sector the modulus is the complementary factor a, and the quotient remains a third tested prime. All progression moduli are at most T+1, strictly smaller than sqrt(X) by a subpower factor. There is no assertion that ordinary GRH or one-prime progression estimates evaluate this pool.

## Reduction

Prime factorization gives Σ_(ℓ^j|n+1) log ℓ = log(n+1). Changing log(n+1) to L costs O(X/L²) over the twins by partial summation and the two-form upper sieve. Repeated prime powers have total weight O(X/L²), by the [global repeat-power estimate](https://github.com/eliottcassidy2000/math/blob/2ce0cfba29bd8250c4d47ce1f0771d36f4d177ea/research/hardy-littlewood-two-mark-upper-product-tail-divisor-switch.md). Omitting the first powers 2 and 3 costs the same. For a first power ℓ in (T,U], the two twin forms have at most O(X/(ℓ L²)) hits by the uniform upper sieve, since U<X^(3/5) at large X. Their discarded total is
   
    O((X/L²) Σ_(T<ℓ≤U) log ℓ/ℓ)=O(X/L^(3/2))

by the prime harmonic sum. For ℓ>U write n+1=aℓ and rename ℓ=q. This gives B_+ *exactly*, without a multiplicity or a boundary correction other than (X+1)/U.

## Correct centering: each sector is one half to first order

For B_− the two-form singular series in the progression gives the model contribution
   
    s₂ X/L² · Σ_(5≤ℓ≤T prime) log ℓ/(ℓ−2) = (s₂/2) X/L + O(X/L^(3/2)).

For B_+ let S(a) be the singular series of q,aq−1,aq+1 as q varies. It vanishes unless 6|a; for a divisible by 6, relative to S(6), every prime p≥5 dividing a multiplies the factor by (p−1)/(p−3). Thus S(a)=S(6) 1_(6|a) ∏_(p|a,p≥5)(1+2/(p−3)). Its harmonic mean is
   
    Σ_(a≤Z) S(a)/a = s₂ log Z + O(1).

To prove this, expand the product over squarefree divisors, and use that Σ g(d)(1+log d)/d converges for g(p)=2/(p−3), p≥5. Its mean coefficient at p≥5 is exactly the twin factor: the expected nonsieving fraction for three forms is (1/p)(1−1/p)+(1−1/p)(1−3/p)=(1−1/p)(1−2/p), before division by (1−1/p)³. At 2,3 only multiples of p in the coefficient a allow the forms, giving respectively 2 and 3/4, again the twin factors.

The log weight cancels the q-log in the three-form model. Therefore
    
    Σ_(a≤(X+1)/U) S(a) ∫_U^((X+1)/a) dt/[log(at−1) log(at+1)]
      = (s₂/2) X/L + O(X/L^(3/2)).

For a direct error bound, discard the part at≤X/L^4, which is O(X/L^5) by the harmonic mean and log(at±1) ≫ L throughout the integration domain (t>U). On the rest, replace the product of logs by L² with relative error O(log L/L). The missing lower endpoints U collectively cost O(X/L²) because Σ_(a≤Z) S(a)=O(Z) by the same divisor expansion. The remaining integral weighs a by (X+1)/a; its leading term is s₂ X log T/L². No prime asymptotic was used to compute either model constant.

The open sufficient estimate is that the signed **sum of both actual-minus-model errors** is o(X/L); neither separate uniform error estimates for each a nor any four-form estimate is required. This is the route where the common marked center is enough: adding the second center would introduce the extra prime form and a larger product modulus without being needed for this global, unsmoothed target.

The [Pell Gaussian seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/narcissistic-primitive-prime-readout-pell-exceptions.md) and the [twin radical two-sided trimming](https://github.com/eliottcassidy2000/math/blob/2ce0cfba29bd8250c4d47ce1f0771d36f4d177ea/research/hardy-littlewood-two-mark-upper-product-tail-divisor-switch.md) distinguish a complementary factor from the marked prime itself; the [Roth two-axis note](https://github.com/eliottcassidy2000/math/blob/e8de425104edc21bbec2c6f085d81befee8afc5a/research/roth_monic_first_output_exact_two_axis_budget_20261215.md) motivates checking which marks really carry independent information before retaining them in a comparison.

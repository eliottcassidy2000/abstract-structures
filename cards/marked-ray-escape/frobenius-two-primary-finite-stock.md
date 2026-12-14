# Frobenius size support for every extension degree with two prime factors

The [two-stock formula at degree p^aℓ](./frobenius-p-power-times-prime-finite-stock.md) carries over without change to D=p^aℓ^b for primes p<ℓ and a,b≥1. If at least three ordered rational points have been marked and h rational sites are free, the allowed unmarked sizes are exactly

    [0,h] + p[0,(q^(p^a)−q)/p] + ℓ[0,(q^D−q^(p^a))/ℓ].

In particular the same residue windows and the same minimal free-rational-site requirement hold for any b; the cap on the supply of p-coins is independent of b.

Proof of the additional step: put x=p^a≥2. Suppose the ℓ-scaled stock from lengths dividing xℓ^(j−1) and divisible by ℓ already fills an integer interval up to its total B=(q^(xℓ^(j−1))−q^x)/ℓ. The case j=2 starts from the preceding card. Set u=ℓ^(j−1)≥ℓ, so every next scaled length is at most xu. Since q^(xu)−q^x ≥ 2^(xu)−2^x ≥ 2^(xu−1) ≥ (xu)²/2 ≥ x u², we have B≥x u²/ℓ≥xu. The middle inequality uses 2^v≥v² for integers v≥4. Adding the new coins one at a time thus extends the entire interval without a gap. Induct through ℓ^b. The p-power-only stock has not changed, and the conclusions of the preceding card depend only on these two intervals. This exactly covers every two-prime degree over every base field, not extension degrees with three or more prime factors.
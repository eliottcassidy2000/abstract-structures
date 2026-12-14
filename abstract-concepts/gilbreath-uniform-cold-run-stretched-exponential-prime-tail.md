# A uniform stretched-exponential upper tail for long cold runs on actual primes

This is a growing-length extension of the [fixed-length cold-run upper sieve](./gilbreath-cold-step-two-consecutive-prime-sieve-tail.md), using the [certified 1.232 sign-menu bound](https://github.com/eliottcassidy2000/math/blob/a9195a12f84b5133135e849cffe806667901d33f/research/gilbreath_cold_sign_wheel_entropy_two_sided_rational_20261214.md). It also works with the trivial two signs per step, at a weaker exponent.

**Theorem.** Fix 0<θ<125/308. For all sufficiently large X, the number of primes P in [X,2X] that start at least floor((log X)^θ) consecutive full-gap changes of magnitude exactly two is

    O_θ(X exp(−c_θ (log X)^θ))

for some c_θ>0. In particular θ=2/5 works. This bounds actual consecutive-prime starts, without imposing a gap cap. It is not an upper bound for the longest cold run or a bound on the prime-2 wall.

**Proof.** Use k=2+floor((log X)^θ) prime labels, and set ρ=1.232=154/125. Choose a fixed β with 2θ<β<1/ρ and a fixed η>0 so small that 3η<log(1/(ρβ)). Put G=exp(ηk). First gaps g>G contribute at most X/G+1 starts: the consecutive-prime intervals beginning in [X,2X] are disjoint, and at most one crosses 2X. For g≤G, the sign word ε in {±1}^(k−2) and g determine the offsets h_j=jg+c_j where c_j are O(k²), by summing the prescribed successive changes ±2. All offsets are distinct for the candidates of interest. Since every label exceeds 11, the finite sign wheel leaves O(ρ^k) possible sign words. Thus there are O(Gρ^k) fixed offset tuples to count, and primality of the offsets is necessary even if consecutivity is forgotten here.

Write D=product over i<j of |h_j−h_i|. The offsets are bounded by O(k(G+k)), hence log D=O(k³). Apply CRT over only primes z<p≤y with z=(log X)^β and y=(log X)/10. Its modulus W has log W≤(1+o(1))y by the prime number theorem (a fixed Chebyshev upper bound with smaller y is enough), so W≤X. All candidates have labels above y. For each tuple, there are at most 2X times the wheel density of possible starts P, since every allowed residue class modulo W occurs at most X/W+1 times. If ν_p is the number of distinct offsets mod p, then

    wheel density ≤ exp(−k Σ_(z<p≤y) 1/p + Σ_(z<p≤y) (k−ν_p)/p).

The collision term is not estimated by charging k for each bad prime. A residue class of s offsets loses s−1 classes and creates binom(s,2) pairs. Count the pairs, each of which contributes a corresponding factor to D. Thus

    Σ_(z<p≤y) (k−ν_p)/p
      ≤ Σ_(p>z) v_p(D)/p
      ≤ log D/(z log z)
      = o(k),

since β>2θ. Meanwhile [Mertens' reciprocal-prime theorem](https://terrytao.wordpress.com/2013/12/11/mertens-theorems/) gives Σ_(z<p≤y)1/p=log(1/β)+o(1). Multiplying the wheel bound by O(Gρ^k) proves the small-gap contribution O(X exp[−(log(1/(ρβ))−η+o(1))k]); choosing the margin as above and adding the large-gap term proves the theorem.

The 1/ρ cutoff comes from paying for the sign menu; the 2θ cutoff comes from using the actual multiplicities of pair collisions in a discriminant of logarithmic size O(k³). This avoids imposing uniformity on the earlier fixed-dimensional Selberg constant. If one uses no sign wheel (ρ=2), the same elementary argument still proves the claim for every θ<1/4. The bound allows infinitely many outliers and so does not contradict the construction of long admissible quadratic ramps.

# The second odd-prime precision of the Catalan shear

This extends [the first-pole calculation](https://github.com/eliottcassidy2000/math/blob/42d33002d17dbb37c34910190524a3de105967e3/research/lagrange-angry-bird-first-odd-prime-clock-split.md). No claim is made about the categorical dimensions beyond the specialization represented by that series.

Let p be odd, B=b+1 have exact valuation s≥1, C(z) be the Catalan generating function, and A_b(t)=1/(1−t²C(t+bt²)). Write D=1+(b−1)t+t³. In R=Z/p^r, its root rho≡1 mod p is simple (D'≡1 mod p at t=1). Put Q=D/(t−rho). For s<r≤2s the exact eventual period is lcm(ord_Q(t), ord_(p^(r−s))(2)). At r=2s+1 the pole has order three, and the exact period is lcm(ord_Q(t), ord_(p^(s+1))(2), p). Here ord_Q(t) is the order of t in (R[t]/Q)^×.

## Proof

Set u=1−2t. Work modulo p^r. As B³=0 throughout the claimed range, the exact square root with constant 1 is

    S=(u²−4Bt²)^(1/2)=u−2Bt²/u−2B²t⁴/u³.

Rationalizing via the Catalan quadratic gives A_b=N/D with

    N=1+bt−t/2−tS/2
     =(1−t)²+Bt+Bt³/u+B²t⁵/u³.

The conjugate numerator N'=1+bt−t/2+tS/2 satisfies NN'=(1+bt)D. At rho the factor u is a unit and N'≡−1 mod p. Thus N vanishes there, removing the inactive pole t=rho. After removing it, on the Q factor the numerator is a unit: modulo p it is proportional to 1−t, and Q modulo p is a unit multiple of 1−t−t². The factor Q is coprime to u as well because 1−1/2−1/4=1/4. Thus multiplication by F=1−t^T removes the Q factor iff t^T=1 in R[t]/Q.

Now work at u=0, where D is a unit. The principal part of F A_b comes only from Bt³F/(Du) and B²t⁵F/(Du³). For r≤2s the last term vanishes, and regularity is equivalent to p^(r−s) dividing F(1/2). For r=2s+1 let F=f₀+f₁u+f₂u²+⋯. Since t⁵/D is a unit at u=0 and v_p(B²)=2s, the coefficients of u^−3 and u^−2 force f₀≡f₁≡0 mod p. Here f_j for j≥1 equals (−1)^(j+1)2^−T binom(T,j), so p divides T. As p is odd, f₂≡0 mod p too. Once these congruences hold the entire B² contribution has no principal part. The last condition is exactly p^(s+1)|f₀ from the B/u term. Conversely this last divisibility already implies p|T: if the order of 2 mod p² has no factor p (the exceptional case), add p as a requirement separately unless the Q factor already forces it.

Thus at r=2s+1 the two requirements at u=0 are p|T and ord_(p^(s+1))(2)|T. The extra p contributes nothing whenever the quadratic or scalar clock already pays for it. These are exactly the local divisibilities for (1−t^T)A_b to be a polynomial, the criterion for eventual coefficient periodicity. The proof does not assume simple roots of Q.

## The 29³ test

For b=28, p=29, rho=22679 mod 24389 and Q=t²+22679t+21836. Reduction using t²=−22679t−21836 gives:

    t^14   = 8295 + 3567t,
    t^406  = 21026 + 5887t,
    t^11774= 1.

The residue order is 14, and these checks give order 11774=14·29², since the kernel of reduction has p-power exponent. Meanwhile 2^28≡30 mod 841 and 2^812≡1, hence its order is 812. The exact full period mod 29³ is therefore **23548**, versus 812 mod 29². In particular the period grows by 29, not by 3 or by a fresh independently multiplied 29.

## Three archive controls

1. [Pell subgroup banks](https://github.com/eliottcassidy2000/math/blob/ee601c9f503fcb066c8493fa3b0a25152cb930f9/research/weil-pell-subgroup-bank-prime-power-prouhet-detuning.md): annihilating a diffuse Fourier component at coprime budgets differs from merely shrinking it at prime-power budgets. Here the principal-part coefficients give the exact annihilation analogue.
2. [Binary two-row automorphism towers](https://github.com/eliottcassidy2000/math/blob/ee601c9f503fcb066c8493fa3b0a25152cb930f9/research/cauchy-binary-two-side-matrix-tower-four-bit-k33.md): a characteristic core survives quotienting, but independent local symmetries must still agree on the overlap. Here the requirement p|T from the derivative may be paid for by an existing clock; it is not a third independent factor.
3. [Even prism matching blockers](https://github.com/eliottcassidy2000/math/blob/ee601c9f503fcb066c8493fa3b0a25152cb930f9/05-knowledge/results/heraclitus_erdos151_even_prism_cubic_blocker_census_20261212.md): two missing staggered matchings change the global count despite agreement of the obvious local checks. For u³ the extra derivative conditions are the analogous missing tests, and the odd-prime binomial identity tells exactly when they are redundant.

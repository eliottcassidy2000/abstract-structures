# Actual Euler prime clusters in both directions of the square array

Write N=A²+u, A=floor √N, 1≤u≤2A. For each positive offset d<A of parity opposite to A, put

    a=A−d,     p_d=A d+(u−d²)/2.

On N≡3 mod 8 this is an integer candidate p_d≡1 mod 4. The key is to fix one coordinate at a time. The following are deductions from [Maynard, Dense clusters of primes in subsets, Theorem 3.4](https://arxiv.org/pdf/1405.2593#page=3), also [published version](https://compositio.nl/Content/prize2018_maynard.pdf). They give actual primes, not just numbers with boundedly many prime divisors. **Neither assertion fixes both A and u simultaneously.** The general [Euler problem](https://hexagonmath.org/pdf/2612.07130v2#page=5) is not solved.

## The linear-forms input

For fixed m and sufficiently small fixed ε>0, Maynard supplies a fixed k≤exp(Cm). For any admissible family of k distinct integral linear forms a_i t+b_i, 1≤a_i≪(log x)^(1/ε), 0≤b_i≪x, at least m take prime values together at ≫ y/(log x)^k integers t in [x,x+y], for x sufficiently large and x^(7/12+ε)≤y≤x. Admissible means no fixed prime divides the product for every t. We take ε strictly smaller than the slack in the stated interval exponents. All implicit constants below may depend on m and the fixed slack, not the varying coordinate. Compare the [aliquot fan construction](https://github.com/eliottcassidy2000/math/commit/093e2c0a1014c8044ce7ca2ced3e045a12ef68b4) and [Gilbreath physical span](https://github.com/eliottcassidy2000/math/commit/901743488a7d07412793ed33370994dceee90e92).

## 1. Fixed A: every sufficiently long subinterval of every large bracket

Fix m≥1 and 0<η<1/12. Fix a target residue s≡3 mod 8 modulo 264 and an odd root residue r modulo 66 with gcd(s−r²,33)=1. In **every** subinterval of [1,2A] of length H≥A^(7/12+η), for all sufficiently large A, there are

    ≫ H/(log A)^k

values of u giving N≡s mod 264 with at least m distinct positive roots a≡r mod 66 and distinct actual primes p_d. Every selected d lies in [1,D_m], with D_m bounded independently of A, s, r and u (and k as in the cited theorem). This is for each pair s,r separately.

Proof. Put w=(s−A²) mod 264 in [0,263] and write u=264v+w. Take k positive d's all equal to A−r modulo 66 and congruent to one another modulo every prime ≤k, for instance start at the smallest positive representative modulo 66 and advance by 66 times the product of primes ≤k. Put h=floor(A/264). In the variable t=v+h the forms are

    132 t + A d + (w−d²)/2 − 132 h.

Their intercepts are positive for A large since d≥1 and 132h≤A/2. They are O_m(A) and distinct, because Ad−d²/2 is strictly increasing here. At 2,3,11 every value is a unit by the two named residues and N≡3 mod 8. At any other prime ≤k, all the forms forbid the same single residue. Above k the invertible slopes exclude at most k residues, and primes dividing the slope were already handled. This proves admissibility.

The t interval has left endpoint comparable to A even for a window at u=1; this is why h was inserted. It contains a subinterval of length H/1000 up to rounding with left endpoint x comparable to A and length at most x. Taking ε<η gives Maynard's range. Every successful t gives one distinct N, and different chosen d give different primes.

**Consequence.** For 0<η<1/12, every sufficiently large interval [X,X+X^(7/24+η)] contains ≫ X^(7/24+η)/(log X)^k such N, for each admissible pair s,r. Indeed this interval cuts at most one square boundary, so one bracket supplies at least half the length up to O(1). Use A comparable to √X in the preceding statement. The exponent 7/24 here measures variation of **N**, not a bound on the size of **a**. In fact these a are close to √N.

## 2. Fixed u: a sharp uniform root width

Fix m≥2, 0<η<1/12 and δ>0. Take a large integer R, R^(7/12+η)≤H≤R, and any 1≤u≤2R. Fix an A class a₀ mod 4 with a₀²+u≡3 mod 8. In [R,R+H] there are ≫ H/(log R)^k integers A≡a₀ mod 4 giving at least m distinct positive roots for N=A²+u with

    1≤d≤(1+δ) log R      if A is even,
    1≤d≤D'_m              if A is odd.

The leading constant 1 for even A cannot be reduced uniformly in u, even for just two roots.

Proof. For even A, the primes in ((δ/2) log R,(1+δ) log R] have total log weight (1+δ/2+o(1))log R by the prime number theorem. Those dividing u have total weight ≤log(2R). Thus unboundedly many remain. Take k distinct remaining primes d congruent to one another modulo every odd prime ≤k by pigeonholing modulo the fixed product. For odd A, use k distinct even powers of two (i.e. numbers 2^j, j≥1) congruent modulo that same product; the exponents may be chosen in a single progression with fixed period.

Take C≡a₀ mod 4 just above max d, and set A=4t+C. Now

    p_d = 4d t + C d + (u−d²)/2.

All intercepts are positive, O(R) uniformly, and odd. Any odd prime dividing d cannot divide u, so cannot divide the intercept. The small odd primes see at most one forbidden residue each by construction. Above k at most k residues are forbidden. The forms are distinct, and their constant/slope ratios differ since u/d−d is strictly decreasing. Their slopes are O(log R). The t interval has length H/4 and left endpoint comparable to R. Apply Theorem 3.4 as before. The condition u≤2R ensures A really is floor √N. In particular this gives arbitrary fixed multiplicities in short windows of the triangular-index family u=2, A odd.

For sharpness fix any 0<δ<1. Take u to be the product of all odd primes ≤(1−δ)log R, multiplied by an odd number in {1,3,5,7} to arrange the required residue modulo 8 for the even A class. The prime number theorem gives u=R^(1−δ+o(1))≤2R. Every odd 3≤d≤(1−δ)log R has a prime divisor of u, which then divides p_d and is strictly smaller than p_d. Only d=1 remains. There cannot be two prime marks in that narrower band for any A in the interval.

## What remains

The conclusions have the form “for each fixed coordinate there are many good choices of the other.” Intersecting these two conclusions does not give a pointwise theorem. A missing entry could coexist with very many successes in its row and column. The [rational-center obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/f9f24053e4784331b3a810b35055824bde9508c3) even permits a single represented N to miss both short end windows entirely.

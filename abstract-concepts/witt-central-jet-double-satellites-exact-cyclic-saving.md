# A central Witt-style jet with many double satellites: exact cyclic saving

Extend [Ramanujan’s three-center antipodal profile](https://github.com/eliottcassidy2000/math/blob/7b72544427890efd145dc02704de1dee252dfd4c/research/ramanujan-witt-three-center-all-central-lengths-antipodal-depth.md) in a direction where the exact **last** Smith loss remains tractable even when the middle losses do not. Over Z_p take a central jet of length m≥1 at 0, and double jets at a_i=p^d u_i, i=1,…,r, with d≥1, 2≤r<p and u_i pairwise distinct nonzero modulo p. Put P(U)=∏(U−u_i)=Σ P_j U^j. The largest Smith loss is

    d(m+2r−1) − C,
    C = min(d, v_p(m+r−1), min_{1≤j<r} v_p(P_j)).

Thus the antipodal test for r=2 becomes an exact **regular cyclic packet test** for every r<p. In particular C≥k iff k≤d, p^k divides m+r−1, and all satellite centers are roots of one binomial U^r−c modulo p^k (with c a unit). One positive saved digit is impossible unless r|p−1. Over an unramified extension of residue size q the identical argument replaces this condition by r|q−1; nowhere does it use an ordering of the marks.

## Exact inverse calculation

Remove the literal m coefficient reads at 0 by integral elimination. The remaining block observes F(X)=X^m H(X) at the satellites, with deg H<2r. For a unit value report at a_i and no other report, the required H has value a_i^(−m) at a_i and derivative −m a_i^(−m−1). At all other satellites it vanishes to order 2. Set Q_i(X)=∏_(j≠i)(X−a_j)^2. Its interpolant is therefore

    [a_i^(−m)/Q_i(a_i)] Q_i(X)
       · [1 − (m/a_i+Q_i'(a_i)/Q_i(a_i))(X−a_i)].

The inverse column for a unit derivative report instead replaces the bracket by X−a_i. Multiplication by monic integral Q_i and translation by the integral a_i preserve the least coefficient valuation. The constant prefactor has valuation −d(m+2r−2); the linear coefficient in brackets is p^(−d) times
     
    L_i=m/u_i+2 Σ_(j≠i) 1/(u_i−u_j).

Thus the maximum inverse-column loss, taking all satellites, is d(m+2r−1)−min(d,min_i v_p(L_i)). By the [multicenter reciprocal criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/35e3d7b6d8da4eeb12f8ad4ddf9bf33b76faf880/abstract-concepts/witt-many-center-hermite-worst-smith-precision.md), this minimum valuation of inverse entries is precisely the largest Smith axis; the removed center columns give unit pivots.

## A complete packet test instead of separate reciprocal sums

Multiplying L_i by the unit u_i P'(u_i) gives (U P''+mP')(u_i). This polynomial has degree at most r−1 and evaluating it at all u_i is an integral isomorphism (the ordinary Vandermonde determinant is a unit). Hence the minimum valuation over the r reports equals the minimum valuation of its coefficients j(m+j−1)P_j, 1≤j≤r. The last coefficient already caps the saving by v_p(m+r−1), since r is a unit and P_r=1. If that cap is positive, every m+j−1 for 1≤j<r is a unit; if not, C=0. This proves the formula.

If the original residues are an aligned coset of r-th roots of unity, fix the lift of u_1 and sample the other lifts independently. Their unique simple-root lifts with u_i^r=u_1^r mod p^k give
     
    Pr(C≥k | aligned residues) = p^(−(r−1)(k−1))

for 1≤k≤min(d,v_p(m+r−1)); beyond the cap it is zero. With residue size q replace p by q. Matching pairwise center distances is therefore compatible with several distinct exact losses, and it is the *cyclic address*, not distances alone, that tells which digits are recovered.

**Example.** At p=7 take r=3,m=47,d=3. Normalized centers (1,30,18) are the cube roots of unity mod 49, since 30²=18 and 30³=1 mod 49. The largest loss is 154 rather than 156. Their residue-matched lifts (1,2,4) recover only one digit and give loss 155. Both packets have the same pairwise distances.

The [cyclic Hermite Fourier packet](https://github.com/eliottcassidy2000/math/blob/a1da9c2882be43d1250ee7d726d415bf22ef4902/research/witt-cyclic-full-packet-fourier-all-jet-lengths.md) uses exact cyclic lifts to split entire blocks; here truncated cyclicity is exactly the condition for the deepest inverse digit. The [Gilbreath split-frontier matching result](https://github.com/eliottcassidy2000/abstract-structures/blob/3926be886a30ae1792bfda1a23f3bc727d70c895/abstract-concepts/gilbreath-ideal-moment-split-frontier-matching-loss.md) is a different alignment phenomenon, and the [prime-dilation Smith archive](https://github.com/eliottcassidy2000/math/blob/596f0d4397f13815d9c75d7d4996e3d7c6a989fd/05-knowledge/results/prime_dilation_response_20261030/README.md) motivates distinguishing determinant budget from the last axis. This remains a local scalar Hasse comparison, not a construction or cross-prime descent of an absolute shtuka.

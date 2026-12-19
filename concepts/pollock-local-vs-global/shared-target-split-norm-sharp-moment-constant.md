# Sharp split-prime moment constant for the marked Pollock sampler

The [quadratic high-moment law](https://github.com/eliottcassidy2000/abstract-structures/blob/8771a1cd9a6878b7c3e9c1eb214d16b31bf75cd0/concepts/pollock-local-vs-global/shared-target-free-norm-all-moments.md) has an exact leading constant. At every split prime p≥5, including 19, set q=1−1/p. For the normalized target density D_k(h,v) of the same uniformly marked model, with uniform (h,v) as reference,
    lim_(r→∞) r^(−2) sup_k ||D_k||_r = 4q²/[5e²(log p)²].
The maximizing ratio of valuation costs is v_p(h):v_p(v)=1:4, not the more symmetric box used to establish the order.

## Uniform valuation profile

Put α=min(v_p(h),k) and β=min(v_p(v),k). Draw a uniformly modulo p^k and choose independent split norm factors x,y. With v=P_h(a)−axy and P_h(a)=a(19a²−8ha+h²), only center layers t=v_p(a)≤β can contribute. For 0≤t<k write a=p^tU with U a unit. The norm must be
    19p^(2t)U² − 8hp^t U + h² − v/(p^t U).
Let l=k−t. The normalized product density at this residue mod p^l is q times its truncated valuation plus O(1), uniformly also at zero. Its average truncated valuation is
    min(2t,2α,β−t)+O(1).
Indeed multiply the forced norm by U, preserving valuation. The smallest coefficient valuation of the resulting cubic after truncation at l differs from the displayed minimum by at most one (the possible extra factor 19 on the cubic term). The linear-in-h coefficient has valuation at least min(2t,2α). If h or v is zero modulo p^k the truncation gives the same minimum. Strip the minimum actual valuation. A degree-at-most-three polynomial with a unit coefficient cannot have four solutions to valuation ≥j in distinct classes mod p^ceil(j/3): Lagrange interpolation on four such inputs would make every coefficient divisible by p, since the denominator valuations are at most 3(ceil(j/3)−1). Thus the excess valuation on uniform unit U has a geometric tail and bounded expectation. This supplies the O(1) even at ties between terms.

Each layer has mass q p^(−t), which cancels the p^t change of output density up to q. The atom at a=0 contributes at most 1. It follows that
    D_k(h,v)=q² Σ_(t=0)^β min(2t,2α,β−t)+O_p(1+β)
            =q² β² I(α/β)+O_p(1+β),
where the β=0 case is bounded and I(x)=∫₀¹ min(2u,2x,1−u)du. This profile is uniform in k.

## Optimize the rare box

I(x)=2x−3x² for 0≤x≤1/3, and 1/3 thereafter. The maximum of I(x)/(1+x)² is 1/5, attained uniquely at x=1/4. With S=α+β the uniform upper bound is D_k≤q² S²/5+O_p(1+S); at α≈S/5, β≈4S/5 it is an equality up to O_p(1+S). The two capped valuations are dominated by independent geometric variables of tail p^(−j), so the r-norm of S² is at most (4/(e² log² p)+o(1))r² by the Gamma estimate for their sum (or direct summation and Stirling). The O_p(1+S) term has r-norm O_p(r). Conversely take k>β, S nearest 2r/log p and α nearest S/5. That exact valuation pair has measure q²p^(−S), and the uniform profile gives the matching lower bound after taking the r-th root. The factor 19 changes O_p(r) precision in this argument, not the leading constant.

This is a local sampling result for the free norm, not a statement about unrestricted integer representations.

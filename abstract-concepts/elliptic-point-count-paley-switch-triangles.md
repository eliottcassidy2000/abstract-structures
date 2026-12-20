# Two Paley tournament views recover the elliptic-curve trace

For E: y²=f(x) over F_p, with p an odd good prime and f a separable cubic, put χ(0)=0 and let r count the roots of f in F_p. The point count gives a_p=p+1−#E(F_p)=−Σ_x χ(f(x)). Let σ_+ and σ_- equal χ(f(x)) away from roots and respectively +1 and −1 at each root. Then Σσ_±=−a_p±r.

For p≡3 mod 4 start from the Paley tournament A, with signed adjacency A_xy=χ(y−x). Switch either cut given by σ_±: the signed adjacency becomes diag(σ_±) A diag(σ_±). Let C_± count directed triangles of the resulting tournaments. Then

    C_± = p(p²−1)/24 − [p²−(−a_p±r)²]/8,
    C_- − C_+ = a_p r/2.

In particular when r>0, two ordinary triangle counts on an ordered pair of unmarked tournaments recover the signed trace, given r. For the level-11 curve y²+y=x³−x² take f=4x³−4x²+1. Direct counts give at p=7: r=1, C_+=9, C_-=8 and a_7=−2. At p=43: r=1, C_+=3086, C_-=3083 and a_43=−6. At p=31, r=0 and a_31=7, but both triangle counts are 1126; the sign is genuinely missing there, not a limitation of the arithmetic formula.

Proof of the score identity: the Paley signed adjacency satisfies AᵀA=pI−J by the quadratic-character correlation of distinct translates (diagonal p−1 and off-diagonal −1). For the latter correlation, the substitution t=(x−u)/(x−v) on x≠v maps bijectively onto F_p except 1, and the product character becomes χ(t). Thus the sum of squared signed scores in either switched board is p²−(Σσ_±)². In any odd-order tournament the number of transitive triples is Σ_x binom(d⁺(x),2), counted by their unique source. Writing the signed score at x as 2d⁺(x)−p+1 gives C=p(p²−1)/24−(sum squared scores)/8. Subtract the two values.

## One marked vertex repairs the missing sign at every odd good prime

Adjoin a marked source ∞ to the unswitched tournament and switch using σ_+ with sign +1 at the source. Its outdegree then counts the positive σ_+ values. Exactly

    a_p=p+r−2d⁺(∞).

For p≡1 mod 4 use any base tournament on F_p in this marked construction; it is only the Paley triangle formula that needs p≡3 mod 4. For r=0, a quadratic twist flips all finite labels and leaves the unmarked switched tournament unchanged, while swapping the marked degree to its complement in p. At p=31 in the level-11 example the marked degree is 12, versus 19 for the twist. The source mark is therefore essential for that purpose.

The [rank preprint](https://github.com/openai/math/tree/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026) uses the same local coefficients in its Euler factors: 1−a_p p^(−s)+p^(1−2s) at good primes. At s=1 this reciprocal factor is #E(F_p)/p. The tournament formulas are an exact local encoding of those inputs, not a proof of an analytic continuation, central vanishing, or the existence of independent rational points. A finite collection of these readings is not a rank certificate.

The [structural atlas B01, B02 and B07](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) supplies three useful archive views: retain the root to read the signed cut; distinguish the squared score from a signed difference; keep the branch-fiber labels long enough to form the paired views before forgetting them.

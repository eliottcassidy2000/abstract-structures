# Odd-binomial seams need only a dyadic alignment

Refine [Shannon's explicit odd-binomial two-seam cover](https://github.com/eliottcassidy2000/math/commit/94fbe1eb2c22df3f456e7d5e21de7eb94858731e). Keep its notation H=2^d, j=d−1−v₂(m)>0, c≡−m mod H, its half-period L and rolling envelope y. The alignment condition L≡1 mod H(d−1)! can be replaced by

    L ≡ 1 mod 2^(j+1+floor(log₂ j)).

This leaves the same worst-case seam repair bound and the same asymptotic drift exponent. It is a sufficient alignment, not asserted minimal.

For an integer a>=1, any fixed binomial of order at most a is periodic modulo 2^u under shifts by multiples of 2^(u+floor(log₂ a)). Indeed by Vandermonde the increment is a sum of terms with factor binom(N,t), 1<=t<=a, where N is the shift magnitude. Since binom(N,t)=(N/t)binom(N−1,t−1), its valuation is at least v₂(N)−v₂(t)>=u. Negative shifts follow by reversing a positive shift, using the polynomial integer binomial. Thus every initial box-sum count S_L(E)^a U(0), expressed by inclusion–exclusion as the fixed integer combination of such binomials in linear functions of L from the source proof, agrees with its value at L=1 modulo 2^u whenever L has that alignment.

For the i-th initial difference of y, a=j−i and the prefactor is (−2)^i c. Its 2-adic valuation is i+v₂(m)=d−1−a. It is therefore sufficient to match the box-sum count modulo 2^(a+1), not modulo H. Each a<=j is covered by the displayed dyadic alignment. At the final difference (a=0), the sign is already irrelevant modulo H exactly as in the original construction. The finite difference recurrence propagates the congruence across every site, completing the integrality check. For fixed d but low drift degree this can substantially enlarge the set of usable periods: j=1 needs only L≡1 mod 4, regardless of d. No prime-contact claim follows.

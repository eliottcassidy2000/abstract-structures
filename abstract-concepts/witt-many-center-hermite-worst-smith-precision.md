# Many marked Hasse charts: read the worst Smith loss without the minors

**Carrier.** Distinct centers a_i in Z_p, with m_i Hasse reads at each, for polynomials of degree below M=Σ m_i. The observation is F(a_i+z) modulo z^(m_i). This extends the [two-center inverse multiplier](https://github.com/eliottcassidy2000/math/blob/8110b82602a362a2978e21bb627198147c4bf60a/research/riemann-witt-two-center-extremal-loss-inverse-and-flat-threshold.md) and its [Ferrers profile](https://github.com/eliottcassidy2000/math/blob/fee339052fbbc9fa042a56011cb23cbd89db62ed/research/witt-two-center-hasse-smith-ferrers-formula.md). Like [the exact-versus-modular transfer card](https://github.com/eliottcassidy2000/abstract-structures/blob/98843d97d7e2ed6c29e8b9a45f4b7a7fa834b39f/abstract-concepts/gilbreath-two-moment-exact-versus-modular-prefix.md), the marked observer and the precision assigned to each coordinate matter. This is an exact scalar Hermite comparison, not gluing the original absolute shtuka.

For each i put Q_i(X)=∏_(j≠i)(X−a_j)^(m_j), and write
```
Q_i(a_i+z)^(-1) = Σ_(k≥0) c_(i,k) z^k.
```
**The largest Smith exponent is exactly max_(i,0≤k<m_i) [−v_p(c_(i,k))]**, ignoring zero coefficients. Thus one truncated inverse series per center gives the exact worst uniform precision loss.

## Proof

The inverse column for a unit report in slot (i,h) is the polynomial
```
Q_i(X) · [z^h/Q_i(a_i+z) mod z^(m_i)] at z=X−a_i.
```
All other jets vanish, the named jet equals z^h, and the degree is below M. Translation by a_i is integral unimodular on coefficients. Multiplication by Q_i does not change the minimum coefficient valuation: after extracting the lowest p-power, the remaining polynomial and the monic factor are both nonzero over F_p, so their product is nonzero. Consequently the minimum valuation of this inverse column is the minimum v_p(c_(i,k)) for 0≤k<m_i−h, and h=0 already tests the entire local series. The least valuation among entries of the inverse is the negative of the largest Smith exponent, because integral basis changes preserve that least valuation.

## A full residue packet saves a digit

Give each center two reads, let p be odd, and suppose all pairwise differences have valuation v≥1. Write a_i=b+p^v u_i with distinct residues u_i modulo p, and let r be the number of centers. The constant inverse coefficient loses D=2v(r−1) digits. The linear inverse coefficient is the constant times
```
−2 p^(−v) Σ_(j≠i) (u_i−u_j)^(-1).
```
If 2≤r<p, some inverse sum is nonzero mod p. Indeed for the residue polynomial P(X)=∏(X−u_i), that sum is P''(u_i)/(2P'(u_i)). The nonzero polynomial P'' has degree r−2 since the leading coefficient r(r−1) is a unit, so it cannot vanish at all r roots. The exact worst loss is therefore D+v.

If r=p, P=X^p−X modulo p, so **every linear coefficient saves at least one digit** relative to that naive D+v bound. The saving is exactly one for **every** choice of distinct normalized lifts, not just equally spaced centers. In fact P'(u_i) is an integral unit, and if all inverse sums vanished modulo p² then all P''(u_i) would vanish modulo p². The evaluation Vandermonde on the u_i is unimodular (all pairwise differences are units), so every coefficient of P'' would then vanish modulo p². Its leading coefficient p(p−1) has valuation one. Thus the exact worst loss is **2v(p−1)+v−1**, uniformly across the full residue packet. At p=5, centers 0,5,10,15,20 lose eight digits rather than nine; spacing 25 gives seventeen rather than eighteen. No pairwise-distance bound sees the cancellation by itself.

For independent checks, compute the determinant valuation of the 2r-by-2r integer matrix whose rows at a are (a^j) and (j a^(j−1)). Subtract the least valuation of its cofactors. This gives the same values at p=3,5,7, v=1,2,3, and r=2,p−1,p (24 distinct parameter triples), without relying on the inverse-series formula. This only obtains the worst exponent; it does not determine all middle exponents.

## The bottleneck labels can move even when the worst loss cannot

On a full odd-prime packet the first residue of the reciprocal-sum defect obeys two conservation laws: its sum is zero and its sum weighted by the residue labels is a unit. Thus at least two named centers have the least possible cancellation. Conversely, fixing any two anchors breaks the affine kernel of the lift derivative. The remaining reciprocal sums can be prescribed independently by Hensel lifting, including made zero. With zero targets the packet is described by one monic differential-equation solution, not by independent local center choices. This refines the labelled inverse columns; it does not contradict a lift-independent unlabelled Smith profile. [Proof and 549 exact lifting checks](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a51a60a98b77d8ee7c383efd87e58512c220642/sources/witt-full-residue-packet-prescribed-linear-hermite-loss.md).

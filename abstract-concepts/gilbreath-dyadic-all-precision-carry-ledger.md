# All dyadic Gilbreath precision layers from a two-state carry matrix

Let a be a half-gap row, let Δ be the forward signed difference, and write N_t(j)=max(0,−Δ a_t(j)) for the negative part at gate (t,j). Then a_(t+1)=Δ a_t+2N_t, and the depth-d apex is exactly
```
(Δ^d a_0)(0) + 2 Σ_{t=0}^{d−1} Σ_{j=0}^{d−1−t}
       (−1)^(d−1−t−j) binom(d−1−t,j) N_t(j).
```
So for a modulus 2^s, the fold term at valuation c=v₂ binom(d−1−t,j) is irrelevant if c≥s−1, and otherwise requires only N_t(j) mod 2^(s−1−c). This is an explicit sufficient ledger, not a minimal encoding claim.

At depth d=2^k−1 compare two prime windows with the same span and identical pointwise residues mod 2^s after aligning their starts. The additive initial half-gap contribution cancels mod 2^s: the aligned prime displacement tape consists of multiples of 2^s and has zero endpoints, and the interior coefficients of signed Δ^(d+1) are all even. Thus only the fold ledger can change the apex at this modulus. The same argument works when the two windows simply match all prime residues mod 2^s, since subtracting their start difference preserves the aligned residue agreement.

## Exact census of all carry layers
Index the Pascal slots by (l,j), 0≤j≤l≤2^k−2. Their valuation polynomial is
```
F_k(z) = ([ [3,z], [1,3z] ]^k)_(0,0) − 2^k.
```
By binary Kummer (equivalently the binary digit-sum formula for factorial valuations), count carries when adding j and l−j. With current carry 0 there are three bit pairs leaving 0 and one leaving 1. With current carry 1 there is one pair leaving 0 and three leaving 1. Weight each outgoing carry by z, start and finish with carry 0, and remove all 2^k choices in the last row l=2^k−1, which have no carries. This proves the polynomial. Its constant is 3^k−2^k and the linear coefficient is (k−1)3^(k−2) for k≥2, recovering the [two-layer mod-eight result](https://github.com/eliottcassidy2000/abstract-structures/blob/fe31ade3c13c92a8c1bf2d898956c8394483bbe4/abstract-concepts/gilbreath-dyadic-mod-eight-two-lucas-layers.md). The next coefficient, for k≥3, is
```
(k−2) 3^(k−2) + binom(k−2,2) 3^(k−4),
```
where the second term is zero when k<4: two carry states are either consecutive (one entry/exit) or separated (two entries/exits). This gives the additional mod-16 fold layer. Example k=4 yields 65+27z+19z²+9z³, totaling 120 slots. No prime-start realization or left-wall theorem follows from the census.

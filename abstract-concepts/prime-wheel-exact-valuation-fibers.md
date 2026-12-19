# What a prime-power read adds to a named hole fence

Continue the [two-hole low-wheel example](https://github.com/eliottcassidy2000/abstract-structures/blob/83cc0bd0b5d8d00fc2d6aa00385b8423be4f1e68/abstract-concepts/prime-wheel-poisson-binomial-fails-without-low-phase-conditioning.md) and the [corner-lift comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/f04278e639fc5e767ab3c395ace5f3cde3eb8132/concepts/pollock-local-vs-global/linear-corner-fence-split-prime-lifts.md). For named integer offsets h_i, prescribe exact orders e_i=v_p(s+h_i) (include e_i=0 for any marks required to stay p-safe). Here is a closed formula for the number of start residues lifting this prescription.

Take E=max e_i and a named offset h_* with e_*=E. The prescription is impossible unless:
1. For every e_i<E, the difference h_i−h_* has p-adic valuation exactly e_i.
2. For every e_i=E, h_i−h_* is divisible by p^E.

When these hold, write s=−h_*+p^E t. All the lower orders are already fixed. At depth E+1 exclude exactly the residues `t ≡ −(h_i−h_*)/p^E mod p` from the tied group e_i=E. If c of these forbidden digits are distinct, there are **p−c** start residues modulo p^(E+1), and every higher digit is free. This includes E=0 with no change of convention. The proof is just the fixed valuation of each difference below E and a one-digit test at equality, so it is independent of the order of the named offsets.

In particular, two holes which are both hit at p^e and satisfy v_p(h_i−h_j)=e are *mutually exclusive* at p^(e+1): each of the two deeper choices has conditional probability 1/p and neither has probability (p−2)/p. For the board with mark 0 and holes 2 and 8, condition on the mod-3 choice that hits both holes; the mod-9 lift visits exactly one of three cases (first, second, neither), equally often. Their perfect positive dependence at the low wheel becomes negative at the next digit, but both still share their original divisor. A deeper read cannot rescue a prime mark already hit at p. These are exact valuation statements, not tests for actual consecutive-prime occurrence.

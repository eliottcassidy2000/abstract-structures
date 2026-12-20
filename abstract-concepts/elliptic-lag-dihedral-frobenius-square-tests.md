# A rational quotient can require quartic lag lifts, but an extremal quotient cannot

For a smooth generic rational value B of the [dihedral lag quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/ccaff5e4cdbf08d5152e4f731c71793b6185bbeb/abstract-concepts/elliptic-extremal-lag-dihedral-quotient-polynomial.md) over an odd field F_q, let

    e_+=χ(B+8),  e_−=χ(B−8),

excluding B=±8. Its monic lag octic has this complete splitting test:

| (e_+,e_−) | lag-octic factorization |
| --- | --- |
| (−,+) | two irreducible quartics |
| (−,−) or (+,−) | four irreducible quadratics |
| (+,+) | eight linears or four quadratics |

For (+,+), choose a²=B+8 and b²=B−8. The octic splits over F_q exactly when a(a+b)/2 is a square. The truth value is independent of the signs chosen. The test is about the degree of field lifts, not about recovering a private elliptic point from a trace.

In particular when B∈F_p is a generic root of the **extremal** quotient, the sign pair (−,+) never occurs. Indeed [Weil's named lag polynomial](https://github.com/eliottcassidy2000/math/blob/8844b0b69bdaa667b03293cabe3bb354012c41ad/research/weil-elliptic-tournament-lag-polynomial-and-even-extremal-extension.md) splits over F_(p²). This excludes a whole quadratic-sign quadrant for its rational quotient values, even when the lag itself does not descend.

## The two signs are characters of the named action

For a lag h in the geometric octet put r=h−1/h and a=r+4/r, b=r−4/r. Then a²=B+8 and b²=B−8, for B=r²+16/r². The maps A:h↦−h and C:h↦1/h both negate r and send (a,b) to (−a,−b). Their product Z:h↦−1/h leaves both a,b fixed. The isogeny-coordinate involution M:h↦(h+1)/(h−1) sends r to 4/r and (a,b) to (a,−b). Thus the kernel on the two signs is {1,Z}. The elements in the sign class (−,+), AM and CM, have order four because M interchanges A and C under conjugation; all nonidentity elements in the other classes have order two.

Over a fixed generic quotient value the dihedral group acts freely and transitively on eight points. Frobenius commutes with all the named transformations. After identifying the octet with the group through one chosen lag, Frobenius is right translation by a group element. The signs above locate its coset modulo Z, and the lengths of all Frobenius cycles are its order, proving the first table.

When both a,b are rational, r=(a+b)/2 is rational and nonzero. A lag lift solves h²−r h−1=0, whose discriminant is r²+4=r a. This gives the additional square test. Changing both signs preserves the discriminant, and swapping one sign replaces r by ±4/r, so the discriminant's character is unchanged because r is already rational and r² is a square. The mechanism adds a field-descent mark to the [unmarked quotient](https://github.com/eliottcassidy2000/math/blob/7d637970c82050b0f0844defb836b2200d5ac61c/research/euler-elliptic-tournament-lag-j-pair.md), not information about BSD rank.

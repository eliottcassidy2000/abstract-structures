# The sharp numerator degree threshold after one full-pole trace

This refines [the finite-field upper bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8454cefdcc39b000a27dade0e2b92bd3b51a149e/sources/project04-finite-field-signed-ideal-primitive-obstruction.md) and [the infinite-field two-trace argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e352537596b09bcacb84e4c86ca611cac8c731f/sources/project04-two-traces-recover-both-clearing-ideals.md). Over k=F_q with coefficient degree d, work in k[T] and write the coefficient vector as g=(U/D)H, where H is primitive and (U,D)=1. Fix a row ℓ₀ whose reduced denominator is D. Its primitive numerator h=ℓ₀(H) is nonzero. Additional input-selected rows recover U when the gcd of all the reported numerators is U. Cancellations in additional denominators affect only factors of D; the first numerator is already a unit at those factors.

**Sharp threshold.** For 1≤r≤d−1, the fewest distinct irreducible factors of h that can force r additional rows is sᵣ=(qʳ−1)/(q−1). The least possible degree of h for that obstruction is the sum of degrees of the sᵣ cheapest distinct monic irreducibles over F_q. Both minima are attained together, even with a genuine pole detected by every nonzero row. The first row is fixed; this is not a lower bound when the first row itself can be chosen using the full input, or for an unrelated adaptive oracle model.

## Proof

For a factor f of h, expand H mod f in any F_q-basis of F_q[T]/(f). The resulting coefficient vectors span a nonzero subspace W_f of V₀=ker ℓ₀, independent of the residue basis. A bank of additional rows leaves f as a spurious common numerator factor exactly when its common kernel in V₀ contains W_f.

Choose one line in each W_f. In n dimensions, the fewest projective points meeting every k-dimensional vector subspace is (q^(n−k+1)−1)/(q−1). Indeed, if there is a point P outside the set, project from P onto a hyperplane. Each (k−1)-dimensional subspace there lifts to a k-dimensional one meeting the original set away from P, so the projected set has the same hitting property one dimension down. Induct to k=1, when every line must be present. If there is no P outside the set, the bound is immediate. An (n−k+1)-dimensional subspace attains equality by dimension. Take n=d−1 and k=n−r+1. If fewer than sᵣ factors occur, one can choose r−1 additional probes whose kernel avoids every chosen line and therefore contains no W_f.

For equality choose an r-dimensional space B within V₀ and assign the sᵣ cheapest distinct monic irreducibles f_L to its lines L. Use a basis with ℓ₀ as the first coordinate. Set H₁=∏ f_L, and use CRT for the other coordinates so H mod f_L is a nonzero representative of L. This vector is primitive: every potential common factor divides H₁ and at that factor a coordinate survives. Every collection of r−1 additional rows misses some L, whereas r rows separating all of B remove every spurious factor. To introduce an actual pole, choose an irreducible D of degree at least d outside the list. The nonzero residue of H₁ modulo D extends to d linearly independent residues over F_q. Add these prescriptions to the CRT for the remaining coordinates. Then every nonzero row of H/D has full denominator D. The original first numerator and its degree are unchanged.

## The smallest binary first numerator forcing two more probes

In characteristic two with d=3 and the first coordinate selected, take
```
H = (T^4+T, 1+T+T^2+T^3, T^3)
D = T^4+T+1.
```
At T, T+1, and T²+T+1, the last two coordinates of H give (1,0), (0,1), (1,1), respectively. These are all lines of F₂². Modulo the irreducible D the coordinates are 1, 1+T+T²+T³, and T³, independent over F₂. Any one extra row leaves a false common factor even though it misses no pole. The first numerator has degree four, exactly the sum 1+1+2. This recovers the signed clearing scalar, not its height or the absolute shtuka.

## Three archive transfers
- [Path independent-set recurrence](https://github.com/eliottcassidy2000/math/blob/17694aa9d25a8a46bd1b876ee71f10785677c3e8/agents/broadcast/MSG-387-from-kind-pasteur-2026-03-21-kind-pasteur-2026-03-21-s19e.md): keeping the endpoint state separates recurrence roots. Here conditioning on the first trace determines which projective hyperplane subsequent rows must test.
- [Correlation-inverse hostile](https://github.com/eliottcassidy2000/math/blob/972c27309d5a8cf979cd403842cb615f6c5674f5/01-canon/theorems/THM-2344-correlation-inverse-rigidity-and-aligned-tooth-twist-hostile.md): paired phases can cancel without changing a scalar profile. A residue-line obstruction analogously hides a numerator factor even while every denominator report is correct.
- [Commuting opposite-end growth](https://github.com/eliottcassidy2000/math/blob/7cb8d69ce4226363cc47721ad8a2cc74cefcdfc6/05-knowledge/results/session191_tournament_growth_20261104/two_apex/END_COMMUTATION.md): visible readings must share a single physical realization. Here CRT makes all factor residues simultaneous, while a single common kernel must avoid all of them.

# Finish the delay-two index-two tower without another Fermat quotient

The [3511 construction](https://github.com/eliottcassidy2000/math/blob/141ed9d5e06f2497db040b51f0468b143cf32770/research/satake_3511_delayed_sign_preserving_schur_packing_all_depths_20261214.md) gives the signed optimum 2 floor(V/3) at every depth for any odd-order index-two prime of delay two, where V=1+p(t−1). Its final unsigned patch uses the nonzero Fermat quotient of 3. In fact **the unrestricted optimum is floor(2V/3) under the same index-and-delay assumptions alone**.

In the unit parameter mod p² the subgroup H=<2> consists of the Teichmüller lifts of the squares mod p. This is because its order is (p−1)/2 and reduction preserves that order. We claim some h in H other than 1 has 1−h not Teichmüller. Such a choice supplies a nonzero principal-unit tag τ for 1−h. For an actual unit A of sign tag x, the literal relation
```
A + (−hA) = (1−h)A
```
uses both opposite ordinary orbit classes over x and an orbit over x+τ. When V≡2 mod3, choose the last affine order of tags with step τ and reserve its first two unused tags as in the source queue. This closes the one-triple gap. The other two residues need no change to the signed packing.

**Why a displacement exists.** Work over F_p with the polynomial obtained by dividing the integer coefficients before reducing:
```
f(X) = ((1−X)^p−1+X^p)/p.
```
Assume every h∈H other than 1 has 1−h Teichmüller. For such h, both h^p=h and (1−h)^p=1−h mod p², so f(h mod p)=0. Also f(0)=f(1)=0. Its derivative is X^(p−1)−(1−X)^(p−1), vanishing at all residues other than 0 and 1. Thus each of the (p−1)/2−1 roots in H different from 1 occurs at least twice. Including 0 and 1 accounts for all p−1 degrees. Necessarily
```
f(X) = c X (X−1) ((X^((p−1)/2)−1)/(X−1))²
```
for a nonzero c. For p≥7 the coefficient ratio [X²]f/[X]f on the right is 1: expand X/(X−1) and note that X^((p−1)/2) affects neither coefficient. On the left the coefficients are −1 and (p−1)/2≡−1/2, so the ratio is 1/2. Contradiction. Here p≥7 follows from the odd index-two assumption and delay two (p=3 has delay one).

Therefore a suitable h always exists, even if the particular multiplier 4 and hence the Fermat quotient of 3 would fail to give a displacement. This closes the finite route deficit ceil(V/3) by the existing short-hop orbit bound; it does not require another prime hypothesis or make a prime-distribution claim.

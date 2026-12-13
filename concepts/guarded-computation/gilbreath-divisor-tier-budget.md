# Divisor tiers refine the Gilbreath height budget

Use the [unimodular marked-route gcd identity](https://github.com/eliottcassidy2000/math/commit/80b08f1bd8aa46736085038598a22cd6c62aa2ae) and [the ordered debt color](gilbreath-owner-debt-coupled-colors.md). Follow an actual larger-parent route forward from a marked height H. After each appended endpoint let x be the height, c the paid sibling height, and g the gcd of the input interval exposed so far. The exact state update is
```
x' = x−c,       g' = gcd(g,c).
```
The divisor is not a selected modulus: g divides x at every stage, and any genuine change of g reduces it by a factor of at least two. This splits expensive divergence between divisibility tiers from cheap repetitions inside a tier.

## Normalized toll code

Write x=g u. In a transition to g'=g/d, where d divides g, set c=g' a. The updated normalized height is u'=d u−a. For a strict drop, d>1 and gcd(a,d)=1, so a≥1. For d=1, a may be zero or positive. In particular after the gcd has reached g_*, every later positive toll before the next strict gcd drop costs at least g_*. Modulo d the new normalized height is −a and therefore is a unit at every newly lost prime; the carry is a marked integer condition, not just parity. The gcd drops themselves occur at most floor(log2(H/g_final)) times.

Suppose a chosen portion of a route begins at height h, ends at height at least b, has t steps, and never goes below divisor g_* (all its current gcds are multiples of g_*). Then at most floor((h−b)/g_*) steps in that portion pay a positive toll. Its longest zero run has length at least
```
ceil( (t−K)/(K+1) ),   K=min(t,floor((h−b)/g_*)).
```
Every such zero run gives the exact intermediate divisibility block of the marked-route theorem. For example a height-six route ending at height two while remaining on the even sheet has at most two positive tolls instead of four. The entire assertion holds at a genuine intermediate cut too: start the divisor register fresh at the selected initial height. This can be stronger on a long late segment whose global exposure gcd has already fallen to one.

## Geometric use

For a segment between specified endpoints with t transitions, r endpoint moves in one direction and t−r in the other, the number of possible route words is binom(t,r). Under a fixed comparison-sign chart each word has its own invertible triangular map to toll coordinates. The divisor tier requires its toll vector to lie in a named sublattice and the bound above throws away every vector outside the available height simplex. This is the precise finite analogue of retaining both valuations and odd residues in an inverse Collatz chart. It does not count how often those sublattices are populated by the actual prime gaps, and a route that reaches gcd one early may gain nothing. The prime step is to constrain where the fresh local divisor can drop relative to the late boundary and the source height.

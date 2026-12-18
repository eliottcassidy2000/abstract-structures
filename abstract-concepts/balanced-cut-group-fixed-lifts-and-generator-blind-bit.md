# Fixed lifts can fail jointly even when every marked generator lifts

The [cyclic marked balanced-cut calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/88abc4e01c91a3b9084dab90aa3d3e3b3cf32f25/sources/balanced-cut-fixed-class-exact-lift-obstruction.md) treats one permutation. For a permutation group H on N=2r named slots, keep the same lattices:
```
A = {x in Z^N : sum x_i=0},   Q = E/<1>,   E = {x in F2^N : sum x_i=0}.
```
If H has orbit sizes m_i and g=gcd(m_i), let C be the space of characters H→F₂ vanishing on every point stabilizer. Then
```
dim coker(A^H -> Q^H)
  = [all m_i even and N/g even] + [r even] dim C .
```
If an orbit has odd size then C is trivial, so the formula gives no obstruction. For a regular action of (Z/2)^d, d≥2, the obstruction has dimension d. There is no ceiling of two bits for general symmetry groups.

## Separate orientation changes from normalized parity

A fixed class has a representative x with h x+x=χ(h)1. This χ is unaffected by changing x to its complement, and the group law makes it additive. On an orbit, choose an initial bit b; all other bits must be b+χ(h). This is well-defined exactly when χ kills its point stabilizer. If χ is nonzero, its kernel has index two and each orbit is evenly split between the two bits; membership in E is therefore equivalent to r even. Thus the image of the character assignment is C when r is even and zero when r is odd. No nonzero character can occur in the reduction of an integrally fixed vector.

For χ=0 the bits b_i are constant on whole H-orbits and satisfy sum m_i b_i=0 modulo 2. Integral invariant lifts are orbitwise constants z_i satisfying sum m_i z_i=0. Bézout, applied after division by g, says the extra condition is sum (m_i/g)b_i=0 modulo 2. If any m_i is odd the two tests agree. If all are even, the normalized test is nonzero; it descends past complement exactly when N/g is even. When N/g is odd simply choose the other representative. These two quotients give the asserted dimension.

## Exact test against checking generators one by one

Suppose marked generators are σ_j, and g_j is the gcd of the cycle lengths of σ_j. A class that lifts for every σ_j must have χ=0, because χ vanishes on each generator. Within this sector, every cycle of σ_j lies inside one H-orbit. Its normalized parity test on these b_i is
```
sum_i (m_i/g_j)b_i = (g/g_j) sum_i (m_i/g)b_i     modulo 2.
```
Consequently **exactly one bit can be invisible to all the generator checks**, and it is invisible precisely when all m_i are even, N/g is even, and v₂(g)>max_j v₂(g_j). Otherwise the generator checks imply a common fixed lift. In the blind case, every generator check loses the joint condition by an even multiplier. A nonzero orientation character cannot cause this particular ambiguity, because it cannot vanish on the whole generator list.

Smallest example: on four slots take (12) and (34). Each has a fixed point, so its own fixed-lift check is unobstructed, but their group has two orbits of size two. The class of (1,1,0,0) lifts as (1,1,−2,0) for (12), and as (1,−1,0,0) for (34). A common lift would satisfy z₁+z₂=0 for orbit constants of opposite parity, impossible even after complementing the representative.

This is an explicit finite model for the distinction between separate tests and a shared equivariant lift. It makes no identification of slot permutations with arithmetic Frobenius or claim about the existence of an absolute shtuka.

## Even every individual group element can miss the same bit

The generator criterion applies unchanged if the list includes every h∈H. The smallest all-elements counterexample has **eight slots**. Let H=F₂² act on four ordered pairs of slots, flipping each pair according to the characters a, b, a+b, a in that order. Each nonzero element fixes at least one pair pointwise: the first three characters cannot simultaneously be one. Thus each element has g_h=1, whereas the group orbit gcd is g=2 and N/g=4. The H-fixed residue class selecting the first pair and no others lifts under every element separately but has no H-fixed integral lift. The class has trivial orientation character, so this is purely the normalized-parity defect.

Minimality: a joint blind bit requires all orbit sizes even and N/g even. At N=2 or 6 these cannot both hold. At N=4 the only possible orbit sizes are (2,2). Each transitive pair has an index-two kernel, and two proper subgroups cannot cover a group: either they coincide or the product of an element in each difference is in neither. Some h flips both pairs, so its individual test detects the bit. Thus eight is sharp.

More generally when all orbits are pairs and H is elementary abelian, each pair gives a nonzero linear character. An element flips them all exactly when the linear equations χ_i(h)=1 have a solution, equivalently when no odd sublist of these characters sums to zero. With an even number of pairs, that odd sublist is the exact test for a joint parity defect invisible to every element. This is a precise analogue of checking individual transports without requiring a common chosen lift, not a statement about actual arithmetic transports.

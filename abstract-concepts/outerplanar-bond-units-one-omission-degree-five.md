# Outerplanar unit bonds: exact degree five at block sizes 8–10 with one omitted Frobenius lift

Consider a connected outerplanar graph whose largest biconnected block has r vertices, r=8,9,10. Require balanced integral charges, unit sums on all bonds, positivity of root-free sums at one real embedding, and a Frobenius lift on the same number-field order at all rational primes except one. The **minimum field degree is 5**. The optimum can omit only 11, without omitting any finite-place bond test. This couples [the sharp unconstrained quartic bound](https://github.com/eliottcassidy2000/math/blob/f58b6d31c30b9b283303f6e66353f34960949d24/research/riemann-cycle-cactus-lenstra-exact-field-degree-through-ten.md) to [the interval and one-exception transport](https://github.com/eliottcassidy2000/math/blob/5d5371c2dca006ca0f938eb07647fac4c4a6b341/research/outerplanar-bond-unit-frobenius-and-interval-criterion.md). Neither optimum separately implies the joint one.

## Quartic obstruction

Suppose an order R⊂K has a Frobenius lift at all but one rational prime q. Away from finitely many primes, two distinct conjugates of a fixed primitive element α∈R remain distinct modulo every prime of the normal closure L: avoid the discriminant of its minimal polynomial. At a prime P of L above such a p, the Frobenius element of P restricts to the given lift on K, since its value on α is congruent to α^p and these reductions distinguish the conjugates. By Chebotarev every element of Gal(L/Q) occurs as a Frobenius element for some such P. Therefore all elements preserve K, so K is Galois. At a given p every choice of P gives the same restriction, so its Frobenius is central in Gal(K/Q). Chebotarev now shows K is abelian. This argument only uses the existence of the lifts, not their commutativity as an extra input.

At every prime with a lift, its reduction is bijective because the lift extends to a finite-order field automorphism. Hence R/pR is reduced, and the discriminant is not divisible by p. Thus K can ramify only at q. With a real embedding it is totally real, because it is Galois. By Kronecker–Weber and the conductor–discriminant formula, K lies in a cyclotomic field of q-power conductor. If q=2, the prime 2 is totally ramified and the residue field at 2 is F₂. If q is odd and [K:Q]=4, the quartic subfield already lies in Q(ζ_q), because the q-power part of the cyclotomic group cannot contribute to a quotient of order four. It is real only when q≡1 mod 8. Then 2 is a quadratic residue modulo q, so its Frobenius in the cyclic group of order 4 is a square. The residue degree at 2 is at most 2, leaving at most four prefix marks.

The Hamilton boundary of a biconnected outerplanar block makes every cyclic interval a bond. Contract the other blocks into their attachment vertices, summing charges. As in the [cycle prefix dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/2e8fb1877377eed3f2d702cec2ef044b2b196bd4/abstract-concepts/cactus-cycle-bond-units-exact-field-degrees.md), the r distinct prefixes must differ by units, so the quartic residue bound is impossible. Degrees at most three are excluded by [Leutbecher–Martinet, Thm. 4.1.1](https://www.numdam.org/article/AST_1982__94__87_0.pdf#page=13): the cubic Lenstra constant is at most seven, with the quadratic and linear cases already excluded by reduction above 2.

## Explicit quintic witness

Take t=ζ₁₁+ζ₁₁⁻¹ in the maximal real subfield. Its polynomial is t⁵+t⁴−4t³−3t²+3t+1, obtained by grouping conjugate powers in the eleventh-root sum. In basis (1,t,t²,t³,t⁴), ten prefix marks are:
```
0 0 0 0 0
1 0 0 0 0
2 2 -1 -1 0
2 1 0 0 0
2 1 -2 -1 0
2 0 -1 0 0
2 0 -2 -1 0
2 -1 -1 0 0
1 -1 -1 0 0
1 -2 -1 2 1
```
The 45 pair differences have norms of absolute value one (22 positive, 23 negative in the listed later-minus-earlier order). To replay, form the 5×5 integer matrix by multiplying the difference by successive powers t^j and reducing modulo the displayed monic polynomial; take its determinant. This determinant was verified by fraction-free elimination, independent of the small coefficient search used to find the marks.

For each block, choose as many of these marks as its longest boundary requires, sort them at the distinguished real embedding, and take the cyclic differences with the resetting difference at the attachment toward the root. Two disjoint connected shores cannot alternate on an outerplanar boundary, so these intervals exhaust the block bond tests. A bond splits just one block, and the balanced charges from the other blocks cancel. Use the same K and marks for all blocks. The commuting lifts ζ₁₁↦ζ₁₁^p for p≠11 restrict to the real subfield. Every bond sum is a unit in the ring of integers, so it also survives at the omitted place itself. This is an exact finite arithmetic model with a single lift omitted, not a construction of Frobenius descent with all lifts or an absolute shtuka.


## The same optimum reaches size 11 and saturates this field

Use the following eleven marks in the same basis:
```
0 0 0 0 0
1 0 0 0 0
2 2 -1 -1 0
2 1 -2 -1 0
2 0 -1 0 0
2 -1 -1 0 0
1 2 -1 -1 0
1 1 -1 -1 0
1 0 -1 0 0
1 -1 -1 0 0
1 -2 -1 2 1
```
All 55 later-minus-earlier differences have integral determinant +1 (28) or −1 (27), independently checked by the 120-term permutation determinant. Their reduction at the place over 11 sends t to 2 and the listed marks to 0,1,5,10,9,7,4,2,8,6,3. Thus they exhaust the residue field there. In particular this field's Lenstra constant is **exactly 11**, not merely at least 10. The preceding quartic obstruction is independent of the block size once it is ≥8, so the one-omission degree-five minimum holds for largest blocks of every size 8–11. No claim is made about other fields at size 12.

There is one more exact separation for this minimum-degree model: if an allowed collection of lifts must preserve positivity of the whole original bond bank under *every composition* at the fixed chosen embedding, then the image subgroup in the cyclic group of order five must be trivial. Any nonidentity generates the group; that would make the cyclic graph's three-bond additive triangle totally positive, impossible by the norm obstruction. Thus the positive-preserving primes have density 1/5 (the completely split primes), while the unit-only Frobenius bank omits only 11. This is the prime-degree specialization of the [positive-orbit subgroup law](https://github.com/eliottcassidy2000/math/blob/eab3aff6bc19b6a2fc11a4fdfab631083b1c6db5/research/graphic-unit-marks-global-frobenius-density-and-positive-orbit.md).

# Minimum visible mass for a heat phase field: a semigroup rule

This uses [Shannon's physical realization of real cyclotomic subfields](https://github.com/eliottcassidy2000/math/commit/6dc1f7fc26a1008fce0da55ce063b34a2ab74f1d) and [Heraclitus's exact phase stabilizer](https://github.com/eliottcassidy2000/math/commit/15daefb1e0e6b6e4523d725b19895288d887bc16). Visible mass counts fixed sites; the common growing family is a permitted filter, not included in that cost.

Fix an odd reduced conductor k, signed unit group U_k=(Z/kZ)^×/{±1}, and desired stabilizer H⊂U_k. For a signed class u, let S_u be the additive semigroup of nonnegative sums of positive odd integers with residue ±u mod k. Then the exact least visible mass for a signature supported on this single reduced conductor is
```
k |H| min over cosets C of H in U_k of [least positive element of ∩_(u in C) S_u].
```
The intersection is nonempty: the least common multiple of any chosen positive generator from each class belongs to it. Thus this is a finite calculation, using that lcm for a cap and testing semigroup membership up to the cap.

**Reduce physical filters to integer weights.** Write the original sizes as k g_i, where gcd(k g_i,G)=g_i for the common growing filter G. For any prime dividing k, the valuation of g_i must equal the valuation of G, independently of i. Removing that common prime-power factor from every g_i and from G preserves the reduced conductor and the phases G/g_i, while lowering the cost. Thus a minimum can be sought among g_i coprime to k. Conversely *any* multiset of such odd g_i is feasible with G=lcm(g_i) and the common depth phase normalized to one. Its phase is G/g_i modulo k, so after multiplying all phase labels by the same unit and inverting, its normalized weight on signed class u is just a sum of positive odd g_i in that class. These operations preserve the stabilizer (the group is abelian). Positive weights must be constant on each H-coset, giving the lower bound. Populate just the cheapest coset with its common weight: its stabilizer is exactly H, giving the upper bound.

## When the single-conductor calculation is globally optimal

If the target field K has nontrivial cyclic prime-power Galois group, the minimum over all physical marks is achieved with just one reduced conductor. Each conductor separately contributes a subfield of K: the exact observer takes the intersection of its phase stabilizers, giving their fields' compositum. The proper subfields of a cyclic prime-power field form a chain, so some local field already equals K. Entire other conductors can be discarded with the filter unchanged. In a search below an upper bound M, it therefore suffices to check odd conductors k divisible by the primitive conductor of K and satisfying k·φ(k)/(2[K:Q])≤M. This lower bound counts the phase orbit and prices each positive phase at least k. For cyclic fields whose degree has two distinct prime factors the chain reasoning does not apply; several proper local fields can have full compositum.

## Sharp quartic example at conductor 17

Let K be the cyclic quartic field fixed by {±1,±4} in Q(ζ_17). Its least visible mass among all physical odd heat marks is **442**.

- At k=17 the signed stabilizer pairs a class with its multiple by 4. For common normalized weight W<13 each available class uses only its unique odd representative ≤11. The only complete pairs in that range are (3,5) and (7,11), whose possible common weights start at 15 and 77. At W=13, (1,13) works. Thus the exact cost there is 2·17·13=442. Physically take a growing size-13 family, thirteen fixed size-17 blocks and one fixed size-221 block. Both phase weights are 221 and the ratio is 13≡−4 mod 17.
- At k=51 an orbit has four phases. To cost at most 442, their common normalized weight must be at most two. Only the ±1 class can have such a positive weight, so this is impossible.
- For k≥85 an odd multiple of 17, φ(k)≥64, and the elementary orbit lower bound is at least 680. All eligible cases are exhausted.

The comparison with the sharp cubic conductor-13 price 130 is a comparison of exact physical minimal costs, not an asymptotic claim over all prime conductors or a claim about synchronizing log-time clocks.

**Uniform search cap.** Euler's complementary-multiplier construction [at prime conductor](https://github.com/eliottcassidy2000/abstract-structures/commit/a59203a525fc7d4f385a97aa778f4a8ab53afd73) works unchanged for odd composite k. If t is any odd positive representative below k of a signed class, both t and 2k−t are odd units in that class, and sum to 2k. Thus the semigroup search for the common normalized weight always stops by 2k. This gives both a polynomial-size finite per-conductor membership table and a bound 2k²|H| on the visible fixed mass without bounding the separate filter's size.

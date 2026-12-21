# Full two-label shores: the exact random torsion law

Start with [Fermat's signed cycle-gcd law](https://github.com/eliottcassidy2000/math/blob/13850037acd10cebb2650523ff116d6d2eba5768/research/fermat-gilbreath-linear-three-shore-torsion.md) for linear, three-shore unread triples. Here the shores have sizes (2,n,n) and both sets of triples at the two distinguished labels are complete perfect matchings. Choose uniformly among the named linear masks of this form. Let H be the cyclic torsion order, taking H=1 for trivial torsion, and let D_n be the number of derangements of n labels. For every d≥2 dividing n,

    Pr(d divides H) = (n!/D_n) [u^(n/d)] (1−u)^(−1/d).

In particular the full distribution is obtained by ordinary divisor Möbius inversion. Along even n, nontrivial torsion has probability

    e sqrt(2/(π n)) + O(n^(−2/3) log n).

Along odd multiples of 3 it has probability

    e·3^(2/3)/Γ(1/3) · n^(−2/3) + O(n^(−4/5) log n).

At prime n it occurs exactly for an n-cycle and has probability (n−1)!/D_n. These probabilities concern finite linear masks, not a random-prime model.

## From alternating hexagons to derangement cycle types

Fix the first matching and index the second matching relative to it. Linearity means the two matchings share no (B,C) coordinate pair, so the relative permutation is a derangement. Conversely every derangement supplies exactly one second matching for the fixed first matching. The joint B–C graph is the disjoint union of alternating cycles of lengths 2j, one for each permutation cycle of length j. Both full matchings use every vertex; no isolated paths remain. Every alternating signed cycle sum has magnitude j. Therefore H is exactly the gcd of the cycle lengths, and in particular divides n.

Given cycle multiplicities c_j, the fraction of all permutations having those multiplicities is product_j 1/(j^(c_j)c_j!). Restricting to multiples of d gives the generating function exp(sum_{k≥1} z^(dk)/(dk))=(1−z^d)^(-1/d); d≥2 already excludes fixed points. Divide by D_n/n! to condition on linearity. For d=1 use Pr(1 divides H)=1, not the unconstrained coefficient. For every divisor h of n, Pr(H=h)=sum_{k divides n/h} μ(k) Pr(hk divides H), from finite Möbius inversion. In the prime case the only nontrivial gcd is n, and precisely (n−1)! permutations have that sole cycle.

## Uniform tail bound and asymptotics

For d≥2 and N=n/d≥1, let α=1/d. The coefficient is

    (α/N) product_{j=1}^{N−1} (1+α/j) ≤ (e/N^(1−α)) α ≤ e n^(−1+1/d).

Consequently a union over the at most log_2 n distinct prime divisors p≥3 is O(n^(−2/3) log n). On even n the p=2 term is the central binomial probability times n!/D_n: at n=2N the coefficient is binomial(2N,N)/4^N. Stirling and D_n/n!→e^(−1) prove the even estimate. For odd multiples of three the remaining factors have p≥5, and the standard rising-factorial ratio for fixed α=1/3 gives coefficient N^(−2/3)/Γ(1/3) times (1+O(1/N)), giving the second estimate. Nontrivial torsion therefore becomes rare at different rates on the two divisibility ladders even though every mask has the same number of triples.

Small exact checks: at n=3 all 2 derangements give order 3; at n=4 the 3 permutations of type 2+2 give order 2 and 6 give order 4; at n=6, 120 give order 6, 40 give order 3, and 105 give order 2 (90 of type 4+2 and 15 of type 2+2+2). The isolated eight-color hexagon is the first cycle-only instance of the same law. The missing step toward Gilbreath is to realize or exclude these joint observation fibers on actual consecutive-prime tapes.

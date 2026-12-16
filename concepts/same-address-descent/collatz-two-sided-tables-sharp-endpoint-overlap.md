# Two-sided Collatz multiplication tables: what can actually overlap?

This is a realization of the two functional graphs and a sharp endpoint-overlap theorem. It does not prove descent or exclude Collatz cycles.

## The table graph

For the full, not shortcut, maps write C_s(n)=n/2 at even n, and C_s(n)=3n+s at odd n, with s=+1 or -1 and n positive. Use states (s,n), arrows (s,n) -> (s,C_s(n)), and a single zero state with its own self-loop. At size m=4n-1 put one physical multiplication square Q_m=(ij mod m), 0<=i,j<m, with two distinct arrow ports. Label them by the signed moduli -m on the +1 side and +m on the -1 side: these are respectively 1 and 3 mod 4. Both ports refer to the same square, since the ideals (m) and (-m) agree. Q_1 is the zero square. All states have outdegree one; sharing a square does not identify the two states or their targets.

The row/column mark for an even arrow is (2^{-1} mod m,n); its output already is the integer n/2. For the odd arrow take (3 mod m,n), lift the output to the ordinary product 3n, and shift by s. The lifted carry is nonzero only at n=1, when 3n=m. The +1 cycle has size labels 3 -> 15 -> 7 -> 3, and the -1 initial arrows are 1 -> 2, 2 -> 1, 3 -> 8, 4 -> 2 at sizes 3,7,11,15. If unsigned sizes must be globally distinct between the two ports, use physical sizes 4n+1 on the + side and 4n-1 on the - side; the requested 3,7,15 are then secondary labels on the + side, not its physical sizes. They cannot simultaneously be used on both sides as globally distinct unsigned sizes. The disjoint-size variant has trivial adjacent common ring quotient on both rails (its plus recurrence is m'=(m+1)/2 or 3m+2).

## Exact seams in the shared-square chart

A common unital ring quotient of Z/a and Z/b is precisely Z/d for d dividing gcd(a,b), because the target is generated as a ring by 1. This requirement preserves row/column addition and multiplication; it does not classify arbitrary product-only maps or geometric overlaps with relabeling.

On a halving move E, m'=(m-1)/2; on an odd move O, m'=3m+c, c=2+4s. Thus an adjacent quotient is always trivial on the minus rail, and nontrivial on the plus rail exactly for odd n=1 mod 3, where it is mod 3. Every two consecutive edges include an E, so a common ring quotient of all three tables is always trivial. At any odd n, the two destination moduli differ by 8 and have gcd 1.

A different, literal overlap keeps both ordinary indices and the canonical residue labels. On every adjacent pair of sizes a<b, the common cells in the a by a corner are exactly ij<a. If the labels agree at residue r, ij-r is a multiple of lcm(a,b); in this chart lcm(a,b)>(a-1)^2 because either gcd=1 or gcd=3 and b=3a+6. So only ij=r<a survives. This gives exactly 2a-1 plus sum_{i=1}^{a-1} floor((a-1)/i) cells: the integer multiplication hyperbola, not a ring quotient.

## Sharp endpoint overlap at a fixed number of steps

For a valid word w in E and O let e,o count the two letters and define B by
`2^e m_end = 3^o m_start + B`.
Begin with B=0 and e=0. Appending E changes B to B-2^e and increments e; appending O changes B to 3B+c*2^e. Because m_start is odd, the largest common ring quotient at the endpoints is gcd(m_start,B). Once the first E occurs B is odd: prior to it there is either no letter or a single O with even B, and each subsequent term added is even. The O-only word has length one.

For any fixed valid word, the largest attainable endpoint overlap over positive starts is the odd part of |B|. To see realizability, break the word into E and OE shortcut steps, with possibly one terminal O. Each E/OE chooses one dyadic digit in the parity itinerary: on a class fixed by the shorter itinerary, its endpoint runs over one progression with odd step. A terminal O similarly fixes one more dyadic digit. Thus the requested itinerary is one residue class modulo a power of 2. Solving 4n-1=0 modulo the odd part of |B| is independent by CRT, and arbitrarily large positive solutions exist.

The largest possible endpoint quotient after exactly t full steps is:
- + side: **9*2^(t-2)+27** for t>=8, attained by E^(t-5)OEOEO;
- - side: **11*2^(t-2)-9** for t>=5, attained by E^(t-3)OEO.

Proof of optimization: for fixed e,o with o>=1, changing OE to EO at local dyadic level e0 changes terminal B by sign( c-2 ), with magnitude |c-2|*2^e0 times a power of 3 from the suffix. The suffix denominators are unchanged; the local change is indeed (c-2)*2^e0. Thus maximize plus B or minimize minus B by pushing the last O as far right as possible, then the penultimate O, and so on, maintaining no OO. The extremal word is E^a(OE)^(o-1)O with a=t-2o+1. Its B is
`3^o + (c-2)*3^o*2^a + (3-2c)*2^(t-o)`.
On the plus side negative B cannot compete: y=B/2^e stays at least -1, since E sends y to (y-1)/2 and O sends it to 3y+6, so |B|<=2^t if B<0. Positive B divided by 2^t is 8*(3/4)^o-9/2^o+3^o/2^t. The coefficient ties at o=2,3, with o=3 winning by the constant; o=1 is smaller, and o=4 is smaller from t=8. For o>=5 use the upper bound 10*(3/4)^o-9/2^o, decreasing there and already below 9/4 at o=5. The minus B is strictly negative, and its magnitude divided by 2^t is 8*(3/4)^o-7/2^o-3^o/2^t. The coefficient peaks at o=2 (11/4); it is 5/2 at o=1,3 and decreases after o=3. The constant favors o=2 over o>=3, and its six-unit loss to o=1 is overcome from t=5. The all-E word gives 2^t-1 in either case. Direct word enumeration checks the formulas through t=18 on both rails. The contrast is sharp: arbitrarily large endpoint quotients coexist with no nontrivial quotient shared by the full path.

A fixed modulus q>1 cannot itself carry the directed dynamics. For even q, two even starts differing by q have successors differing by q/2. For odd q, a residue class has both parities, and agreement between their successor residues would require 5n+2s=0 mod q for every n, which is impossible. Use an ordered parity/valuation word and an integer return or descent witness, not a finite residue graph alone. For comparison, see [Bernstein–Lagarias on the shortcut parity itinerary](https://websites.umich.edu/~lagarias/doc/bernstein.pdf) and [Tao's almost-bounded orbit theorem](https://arxiv.org/abs/1909.03562).

## Gilbreath comparison: exact common late slab with one changing edge

For fixed first 2h half-gaps, vary only the last one. All differences except the right boundary are fixed. Write z_(t+1)=|z_t-a_t| for its fold against the fixed neighboring entry at time t. If two distinct terminal outputs have equal integer late drop magnitudes, the shared right-boundary drops cannot be positive: a positive equal drop would force the two right entries to coincide forever. Conversely all late right drops vanish precisely when each z_h is at least the exact tail cost S=sum_{t=h}^{2h-1} a_t. There are then no late folds, the late slab is identical, and the terminal outputs are z_h-S. Thus the exact test for different apices and equal late slabs is distinct z_h values in the same translation region [S,infinity); a nontrivial congruence mismatch must be paid for in the early fold composition, not the late geometry.

An independent consecutive-prime sieve through 24,000,000 compared each later window with the first one for its key (exact first 2h gaps, last gap modulo 8), ignoring equal last gaps. At h=4, among 1,507,112 windows there were 658 such first-reference comparisons, 40 with equal late slabs and different apices, of which 15 also differed modulo 8. The least height found in this first-reference comparison is 11, attained by the [known actual-prime pair](https://github.com/eliottcassidy2000/math/blob/faac2c2b65aeec8c4a5a34e72b0d35cd3aaf192b/research/gilbreath-actual-prime-apices-differ-with-identical-full-late-carries.md) at 28,541 and 424,811. Its translation threshold is 2; the first strict comparison mismatch is at t=1. At h=8, there was no different-last-gap repeat of the key in 1,507,104 windows. These are finite off-wall tests, not results for the prime-2 boundary.

## Three archive transfers

- [Zeckendorf path normal form](https://github.com/eliottcassidy2000/math/blob/ff21109996514960bedab4199ce69fdfea3a2408/04-computation/lrc_zeckendorf_bridge_s451.py): no adjacent selected Fibonacci positions is an exact combinatorial dictionary for the legal O-mask. It does not preserve numerical values; the dyadic CRT progression realizes those masks in these orbits.
- [Pfaffian tournament fingerprints](https://github.com/eliottcassidy2000/math/blob/ff21109996514960bedab4199ce69fdfea3a2408/04-computation/pfaffian_sum_formula.py): an aggregate can forget the orientation class needed for cycle counts. Here the endpoint gcd is exactly an aggregate of the affine word and cannot recover the intermediate maximal quotient, which is trivial after two steps. The archive's exploratory cycle calculations are not used as a theorem.
- [Farey prefixes and Euler-product bookkeeping](https://github.com/eliottcassidy2000/math/blob/ff21109996514960bedab4199ce69fdfea3a2408/07-reflections/the-cut-prefix-is-a-continued-fraction-times-an-euler-product.md): separate prime 2 from the odd local conditions before coupling them. In the table problem the separation is exact by CRT, not an asserted analytic factorization or an estimate for prime occurrences.

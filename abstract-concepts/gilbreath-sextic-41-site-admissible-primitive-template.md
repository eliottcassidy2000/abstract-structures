# The 41-site sextic winner has a primitive admissible lift

[Hardy's exact all-subset witness](https://github.com/eliottcassidy2000/math/blob/83949301fe0ea675973f9852a3f584aed59ac1e3/research/hardy-gilbreath-sextic-all-subsets-exact-threshold-42.md) is an increasing integer-valued sextic sequence y(0),...,y(40) in which every eight-site absolute-difference board has 28 distinct positive entries. Its offset residue counts at primes through 41 are:
     
    primes  2 3 5 7 11 13 17 19 23 29 31 37 41
    counts  2 3 5 5  8  8 11 14 14 17 22 22 27
     
So the original word cannot occur as a translate at arbitrarily large primes: it fills classes modulo 2, 3, and 5. The **least admissible uniform integral dilation is 30**. A dilation coprime to a prime merely permutes residue classes, while multiplying by that prime collapses them to one class.

There is also a **nonuniform admissible perturbation with gcd of gaps exactly two**. Put
     
    B = 2·7·11·13·17·19·23·29·31·37·41 = 20283350901814
    M = 30·2^61 = 69175290276410818560
    z(i) = M y(i) + B i².
     
At 2 the offsets are even; at 3 and 5 they are a unit multiple of squares (two and three classes, respectively). At larger primes through 41 the quadratic correction vanishes and M is a unit, so the counts remain as above. Every prime >41 has too many residues to be filled by 41 sites. The gcd of consecutive differences is exactly two: the first difference is 2 mod 4. No odd prime ≤41 can divide them all since each corresponding count is at least two. For p>41, if all values were equal mod p then their second differences, a degree-four polynomial, would vanish at all 39 successive positions. Its leading two coefficients are M times 100000007 and −7605999707, which are coprime, and p does not divide M. This is impossible.

**Why all boards survive without rescanning 95 million subsets.** At any site, `|z(i)−My(i)|≤1600B`. An entry at depth j changes by at most 2^j times this, by the Lipschitz inequality for absolute differences. In an eight-site board the largest depth is seven and it occurs once, so the difference between any two distinct entries changes by at most (128+64)·1600B, less than M. Before perturbing, positive entries and every nonzero pair difference are integer multiples of M. Hence all entries remain positive and distinct, and the marks remain increasing. The new span is 42809281890268066960472670930620800. This construction is for exact existence, not an economical span.

**Conditional arithmetic transfer.** Under Dickson's prime-tuples conjecture either admissible template (30y or z) occurs as a translate of consecutive primes. As in the [cap-wheel template theorem](gilbreath-cap-wheel-global-thresholds.md), impose a distinct fresh prime > span divisor on each omitted odd address, keeping all selected linear forms admissible. Consequently the size-41 lower witness transfers to actual prime blocks under Dickson while retaining its sextic polynomial description. It is not an unconditional assertion about primes or the leading Gilbreath wall.

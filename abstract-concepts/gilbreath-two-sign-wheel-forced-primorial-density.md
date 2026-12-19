# Exact density price of keeping both signs of a Gilbreath impulse

Use the [off-center two-arm test](https://github.com/eliottcassidy2000/abstract-structures/blob/d920b983e0ce80b62b3131d7e6979ae8161706ec/concepts/local-update-global-read/gilbreath-one-pulse-two-plateau-exact-wheel.md) and [Euler's concurrent forced-primorial result](https://github.com/eliottcassidy2000/math/blob/f0d5324d8481d20fd4d5bd8abaef16315f70c28e/research/euler-gilbreath-both-signs-two-arc-primorial.md). Each arm has L positions, the ordinary half-gap is b>|e|, and the exceptional gap is either b+e or b-e for fixed nonzero e. We assess whether each of the two separate patterns has some allowed starting phase, not necessarily the same phase.

Every odd prime p<=L must divide b for either sign. For L<p<=2L and L>|e| let s=2L-p. The excluded nonzero residues for one sign are -e/j for 1<=j<=s, and for the other they are e/j. Inversion and multiplication leave cardinalities unchanged; [1,s] and [-s,-1] either are disjoint or together cover all nonzero residues. Thus exactly 2(p-L) residue classes are allowed for either sign individually, and exactly max(1,3p-4L) permit both. The zero class always survives. The latter count is 1 at all primes through (4L+1)/3, accounting for the raised primorial floor. For L=8 and e=2 the exact counts are 60 and 7 out of 143 classes over the old floor, respectively; at L=16 they are 131040 and 3335 out of 6678671.

Let D1 be the density of one-sign survivors conditional on the old primorial; let D2 be the density of both-sign survivors conditional on the new primorial. With fixed e, as L grows,

    log D1 = -(log 2 + o(1)) L/log L,
    log D2 = -((4/3) log(3/2) + o(1)) L/log L.

By CRT these densities are products of 2(p-L)/p for L<p<=2L and (3p-4L)/p for (4L+1)/3<p<=2L, respectively. Their logs are prime sums. The prime number theorem yields the respective positive integrals of log(x/[2(x-1)]) from 1 to 2, and log(x/[3x-4]) from 4/3 to 2. To control the logarithmic singularity, the innermost sqrt(L) interval costs O(sqrt(L)log L) even counting all integers. Divide the remainder of an endpoint neighborhood of width eta L into dyadic intervals; Brun–Titchmarsh bounds O(h/log L) primes in each interval of width h>=sqrt(L). The resulting normalized error is O(eta(1+|log eta|)); first apply PNT away from the endpoint, then let eta go to zero.

On the *same* old floor, the relative density of both-sign to one-sign survivors is therefore exp(-L/3+o(L)): the first-order cost is the new forced primorial. This is a statement about admissible gap residues, neither the actual starting-phase density nor occurrence among consecutive primes.

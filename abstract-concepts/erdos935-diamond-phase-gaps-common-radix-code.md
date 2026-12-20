# A common sign-run code transfers low phase gaps to every radix

[All-radix third-gap calculations](https://github.com/eliottcassidy2000/math/blob/fc14e194f695f70f6e657f5a31c1acada1e37504/research/heraclitus-erdos935-diamond-wrapped-phase-third-gap.md) and the [exact first nine binary gaps](https://github.com/eliottcassidy2000/abstract-structures/blob/91736087f6d160a8b66a4ed92b1b4daec17ec87b/abstract-concepts/erdos935-diamond-thue-morse-nine-phase-gaps.md) can share one phase language. In every integer radix b≥2, the first nine positive recurring disagreement values are attained by the same sign itineraries as in binary. In particular the fourth value is

    2(b^7−b^5+b^4−b^3+b)/(b^8+1).

The essential transfer is an order isomorphism for the complete low-radius sign-run subsystem, not just nine independent finite cases.

## A single ordered code

Use centered signed phase x and define a run as consecutive phases of the same sign. At the starts of consecutive runs of length ell, their magnitudes y,z satisfy y=(1−z)/b^ell, provided no digit beyond −1,0,1 is used. Conversely, every one-sided sequence of run lengths ell_i∈{1,2} has a unique bounded realization via these nested contractions. All start values lie in a compact positive interval

    (1−1/b)/b² ≤ y ≤ [1−(1−1/b)/b²]/b < 1/b.

Between starts the intermediate magnitude is multiplied by b; the end of the run has magnitude (1−z)/b <1/b. It thus gives an actual centered radix-b orbit with alternating signs, not merely a formal code.

The order of two different start values is independent of b. A length-one start is >(1−1/b)/b, while a length-two start is <1/b², and the sharper bound z<1/b makes length one strictly larger even at b=2. For a common first length the order is reversed on comparing the next start, since the map is decreasing. Thus the first differing run length, with parity of its index, fixes the order in every radix. The bijection between start sets is continuous and strictly increasing: the unique realization depends continuously on the symbolic tail, and compactness makes each injective coding a homeomorphism. The peak at the end of a run is (1−z)/b, so the same conjugacy gives an increasing continuous correspondence between limsup peaks across radices.

## No additional smaller orbits escape the code

All coded peaks are at most b^−1−(b−1)b^−4, strictly below b²/(b³+1) and 1/b. Any orbit whose limsup is below b²/(b³+1) eventually stays under a radius R smaller than that threshold. It either reaches zero or has repeated sign flips (constant sign would expand indefinitely). After each flip the magnitude is at least 1−bR; a three-term run would reach b²(1−bR)>R, impossible. So every sufficiently small nonzero limsup belongs to the code. In particular there is no extra value beneath the transferred ninth threshold. Because the translation of the spectrum is order preserving, the exact binary certificate establishes the first nine in every b.

## Explicit replay of the transferred fractions

For the periodic binary orbit of level k, take the signs s_i=(-1)^{popcount(i)} for 0≤i<2^k, periodically. Put d_i=s_i if s_i differs from s_(i+1), and d_i=0 otherwise. Then x_i=Σ_(j≥0) d_(i+j)b^(−j−1). The sign itinerary is the same coded orbit, and the winning peak uses the same phase by the order argument. With L=2^k, the second half of d is the negative of the first, so the peak x_0 is

    [Σ_(i<L/2) d_i b^(L/2−1−i)]/(b^(L/2)+1).

Multiply by two for label disagreement. At k=4 the first half of d is (1,0,−1,1,−1,0,1,0), giving the formula in the title. This is a symbolic transport of the limiting grid observation, not an extension of the binary prime-block results or an assertion about all larger phases.

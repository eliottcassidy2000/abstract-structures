# Sieve only the opposed-center collision: a power-sized fifth tail

The [parabolic equal-peak norm](https://github.com/eliottcassidy2000/math/blob/6bdfe915d10ef4de0b884562244b78d9273b1428/research/gilbreath_parabolic_norm_equal_ramps_logarithmic_fifth_tail_20261214.md) gives four almost maximal cold ramps and an unbounded logarithmic fifth tail using a growing primorial. One need not synchronize all primes up to the tail length. There is an absolute η>0 such that **infinitely many caps B admit at least 2B+Ω(B^η) cold comparisons before a first hot half-height of exactly 4**, unconditionally in the all-prime wheel model. In fact an example exists at B of order T² for every large T, with excess of order T^(2η).

## The only new collision polynomial

Use the same four equal ramps at floor 1 and peak

    b=1+t(t−1)/2,   P=2(b²−1),   B=2b.

Their protected opposite centers follow from the parabolic identity in the linked proof. At the floor after the fourth ramp append half-gaps 2,3,…,L+1, then L+5. The first L appended comparisons are cold and the last has half-height 4. Total cold length is 2B−4+L. The partial fifth ascent sits inside the positive quadratic chart with center 2P−1/4. The doubled differences from the two negative centers are 5 and, up to sign, 4b²−9. Thus at inert primes the only new possible centered collision outside 5 is supported on the fixed polynomial

    F(t)=4b²−9=(t²−t−1)(t²−t+5).

## Three arithmetic ranges

Fix K₀ sufficiently large so that at every p>K₀ any five distinct quadratic character requirements of either sign have more than one simultaneous nonzero solution. More precisely the standard squarefree [Weil character bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) gives p/2^m−O(√p) uniformly for m≤5 by expanding indicators, then subtracting at most five zero centers. The same threshold works when coincident compatible demands have been merged.

Let M be the product of odd primes ≤K₀ and put t=Mk. Choose L divisible by 105. For p≤K₀, t≡0 and b≡1, so both mountain translations vanish. The first L added offsets belong to an already used full quadratic image. The single hot point has offset (L+2)(L+3)+6 modulo these primes. At 3,5,7 it is 12 and preserves the known hole. At every odd p≥11 the two old images have at least two holes (their distinct-center two-character bound is ≥(p−5)/4); hence this single endpoint cannot fill them. Parity handles 2.

For K₀<p≤z, require p∤F(t) whenever p≡3 mod 4 (we can and will sieve **all** these primes, including split ones, for simplicity). Then all five image demands are compatible after any mergers: a split prime cannot make opposite signs disagree, and at inert primes the new problematic coincidence is excluded. The five-character count leaves a hole even after adding the single hot endpoint.

For p>z, forget the fifth chart altogether. The previous four-chart Hasse bound leaves at least (p−39−10√p)/16 holes. At most L+1 new labels are appended. Take L=105 floor(z/(4200)), so L≤z/40, and for sufficiently large z all p>z have more than L+1 holes. Such primes are allowed to divide F(t); one never asks for the complete fifth image there.

## A fixed-dimensional lower sieve supplies t

Sieve k in [T,2T] for prime divisors of F(Mk) at K₀<p≤z. Since each such prime has degree four and p>K₀≥5, at most four residue classes are forbidden and no local class is forced. Denote the number of roots by ρ(p). For squarefree d in the sieve range, CRT gives Tρ(d)/d+O(ρ(d)) sampled integers divisible by d in the polynomial, and ρ(d)≤4^ω(d). The usual dimension condition follows from ρ(p)≤4 and Mertens' product, enlarging K₀ if necessary. The lower [fundamental lemma of Rosser's sieve](https://www.impan.pl/shop/publication/transaction/download/product/102606?download.pdf=#page=4) with level D=T^(1/2) and z=T^δ, for a sufficiently small fixed δ>0, gives a fixed positive fraction of the main sieve product after subtracting the total remainders. The main term is ≫T/(log z)^4; the remainder is O(D log³(2D)) by 4^ω(d)≤d₄(d). Hence some k exists for every large T. For these k the fixed modulus M ensures t is of order T, so B is of order T². The fifth ascent fits below b, and L is of order T^δ, proving the claimed statement with η=δ/2.

This does not make a *full* fifth ramp admissible, disprove a bound (2+ε)B, or realize the words on actual consecutive primes. It shows why the logarithmic excess was a cost of enforcing a small-prime phase everywhere, not a barrier of the quadratic-chart construction.

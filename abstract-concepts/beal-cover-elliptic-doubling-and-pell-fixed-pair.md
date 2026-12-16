# Beal covers, elliptic doubling and the Pell pair

**Status:** exact identity of rational maps, not a new arithmetic height theorem. See the [equation ledger and derivation](https://github.com/eliottcassidy2000/math/blob/ffd6dd724ab94f3127db9e7e982e6a08a385c477/research/littlewood-beal-prime-order-three-number-ledger.md) and [the public Beal preprint, §3.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf#page=8).

## Two exact transports and the mark they lose

From z=U³ let R=((z−1)/(z+1))² and T=((z−i)/(z+i))⁴. The mirror z↦−z fixes R and inverts T. Projecting to the invariant T+1/T−2 gives F(R)=−64R(1−R)²/(1+R)⁴. On E: y²=x³−x, the quotient R=x² of the elliptic coordinate gives exactly F(R)=−4/x(2P)². Thus a doubling operation, followed by a reciprocal rescaling, makes the same rational function as the two-cover comparison after removing the mirror mark. The finite ramification partitions are (2,1,1) at 0 and (2,2) at −4, and the pole at −1 has index four.

## Archive source, not just archive destination

The [square-triangular Pell compiler](https://github.com/eliottcassidy2000/math/blob/1af639e29989b45d16b44ca2bdeca23df9111ce1/07-reflections/square-triangular-pell-pythagorean-clock-compiler-synthesis-codex-20260812.md) uses even powers of the silver unit 1+√2. The two ramified addresses over −4 of the Beal bridge are the first such norm-one unit and its inverse: F(R)+4=4(R²−6R+1)²/(1+R)⁴. In the earlier Pell carrier, multiplying X+Y√2 by 3+2√2 gives the integral transition [[3,4],[2,3]] with the same characteristic polynomial R²−6R+1; the conjugate root is its inverse eigenvalue. This identifies the exact same quadratic unit and its opposite directions, beyond a shared numeral. It does not give a bijection between Pell indices, Beal solutions, or marked points on E.

**Transfer test:** before using a common scalar comparison to read local contacts, keep track of whether quotienting by an involution lost the branch/orientation you need. Here F determines the unordered pair {T,T⁻¹}, not the original T, and the x² coordinate also forgets elliptic automorphism data. The dyadic and triadic bad places of the original paper still require their own local analyses.

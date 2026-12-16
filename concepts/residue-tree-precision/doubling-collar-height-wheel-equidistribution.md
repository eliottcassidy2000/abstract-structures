# Doubling-collar height against a prime wheel

Use the [binary-ruler collar](https://github.com/eliottcassidy2000/math/blob/df9b61f0ff8fa1e24527cbb4613707a7fb35c276/research/gilbreath-doubling-collar-binary-ruler-and-height-law.md), with companions 2^j−1 in inverse-fold order, width w, and natural incoming range [0,S], where S=2^w−w−1. Write F(x) for the terminal half-height. This note counts model inputs, not primes or prime-gap probabilities.

## Each height has a sparse exact address list

For 0≤k≤w−2 put n=w−k−2. The cap-k centers are

    b_i = 2^(k+1)+w−k−3 + 2^(k+2)i − 2 popcount(i),  0≤i<2^n.

At k=0 each center is one input of height 0. For k≥1 the exact-height inputs in each cap-k band are its **center and two endpoints**, at offsets 0 and ±(2^(k+1)−2). To see this, at the first splitting step the two cap-(k−1) intervals inside the cap-k band are centered at offsets ±(2^k−1) with radius 2^k−2. They occupy all sites except the three named positions. The remainder of the common folding construction reflects/translates the entire three-position pattern, preserving it. Restricting to [0,S] removes only the last right endpoint for k≥1; it was at S+k and the radius is ≥k. Height w−1 is a separate one-site case.

## Wheel equidistribution and a growing-modulus limit

Fix modulus m, and let g=gcd(2,m), M=m/g. Every exact-height position has parity S+k mod 2. Thus for even m there are exactly M compatible residue classes; for odd m use all M=m classes. After subtracting the constant and dividing the variable part by 2, the center is a sum of n independent fair-bit terms with weights a_j=2^(k+1+j)−1 in Z/M. This normalization is also valid for odd m, where 2 is invertible. The three fixed offsets just give three translates of this distribution.

For a character t, write ∥·∥ for distance to the nearest integer. The consecutive weights satisfy a_(j+1)−2a_j=1. Thus on every disjoint adjacent pair the sum of the two squared character distances is at least ∥t/M∥²/5, by the triangle inequality and Cauchy–Schwarz. A fair term has Fourier magnitude |cos(πta_j/M)|≤exp(−π²∥ta_j/M∥²/2). Fourier inversion therefore bounds the pointwise relative error from the uniform class mass 1/M by

    2 sum_{t≥1} exp(−(π²/10) floor(n/2) t²/M²),

using representatives up to M/2 and bounding the finite sum by the displayed infinite one (for n≥2). The removed endpoint adds O(M·2^(−n)) to the relative bound, and contributes no error at height 0. In particular the relative error tends to zero uniformly for M=o(sqrt(n)). For any fixed height and odd fixed wheel, the geometric height law is unchanged by retaining any nonempty collection of residue classes.

The square-root scale really is necessary for a theorem uniform in height and modulus. Take M=2^a, m=2M, k≥a, and n/M² tending to a fixed positive constant. All normalized weights a_j are −1 modulo M. The first Fourier coefficient of the center has magnitude |cos(π/M)|^n, bounded away from zero. For the exact-height mixture the relative shifts after dividing by 2 are 0 and ±(2^k−1), which reduce to 0 and ±1. Its Fourier multiplier tends to one. The clipped endpoint has vanishing mass. So on this sequence the law stays a positive total-variation distance from uniform even among the parity-compatible classes. This does not claim sharp mixing for a single fixed k and arbitrary growing moduli.

## Which primes can rule out the next endpoint?

Assume w is odd and w≥3. In normalized wheel coordinates (offset+2)/2 at an odd prime p, the base tuple occupies powers 2^j for 0≤j<w, plus u=2^w−1. The extension adds u+x. The extended tuple fails admissibility at p **iff** 2 is primitive mod p, w≥p−1, and x≡1−2^w mod p.

Indeed if the order of 2 is proper, for p≥5 the initial orbit plus u has size at most (p+1)/2<p−1. At p=3 the order is full. For full order, if w≥p−1 all nonzero residues are present and u is nonzero because w is odd, so just residue 0 is missing. The only other possible cardinality case is w=p−2. There the missing nonzero power is 1/2 and u=−1/2 is already among the powers; the base still misses two residues. For smaller w there are too few entries. At p=2 the original offsets are even and cannot cover both classes. On any fixed product of the tested odd primes, the retained proportion at a fixed k consequently tends to the explicit product of (1−1/p) for the active primitive-root primes. This is a bounded-wheel statement. The full growing wheel and actual prime occurrence are not covered.

The exact address formula and wheel criterion were separately replayed for widths 3 through 15, comparing 65,398 exact-height positions and 889 local extension residue checks.

## Archive transfers

- [Signed-runner homometry](https://github.com/eliottcassidy2000/math/blob/88b4e2421479be53ff205465a7f691c651fd776f/01-canon/theorems/THM-415-signed-lrc-prime-orbit-full-via-homometry.md) distinguishes the whole signed Fourier observable from its unmarked histogram. Here the three named positions carry the joint height/residue distribution.
- [Prime-local Walsh bijection](https://github.com/eliottcassidy2000/math/blob/05200ca95d5f8109fe05ae48fc5a0174ab7637ec/05-knowledge/results/prime_local_walsh_bijection_20261020/PRIME_VALUATION_THEOREM.md) keeps a selected prime in its weighted pairing while not asserting simultaneous preservation at all primes. Here a selected wheel mixes; that does not justify an unrestricted prime sieve.
- [Cyclotomic marked cross](https://github.com/eliottcassidy2000/math/blob/cb13a0d404c1e5f5eacc4015b54ce3c9a5613668/05-knowledge/results/cyclotomic-hidden-cross-recovers-orbit-multiplicities.md) adds a named observer to recover multiplicities invisible in a depth list. The three-address refinement likewise supplies precisely the mark lost by the scalar height histogram.

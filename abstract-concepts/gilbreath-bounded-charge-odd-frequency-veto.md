# An odd-frequency veto for a bounded-charge Gilbreath lane

**Proved for the relaxed binary gate filter; no prime-distribution hypothesis is used or proved.**

[Euclid's common-path criterion](https://github.com/eliottcassidy2000/math/blob/30bde7b662ea48e2a82f22d33428e51f5e8d832f/research/euclid-gilbreath-multiple-gate-nesting-and-sharp-polynomial.md) puts every tape with at most r charges into the XOR of r shifted binomial-parity masks. [Gauss's near-period argument](https://github.com/eliottcassidy2000/math/blob/deeedc83bbdbb52ad640e0a6554de02faf79c8f9/research/gauss-gilbreath-finite-cap-dyadic-near-period-markov-gap.md) excludes sufficiently long exact runs of nondyadic least period. We get a uniform power saving for Fourier probes on arbitrary subintervals, and a sharp limiting Hamming obstruction for the period-three example. The proof does not need the nesting inequalities, so the veto also applies to the larger unconstrained XOR filter.

Let f(i) be the XOR of at most r masks b_j(i)=1[((i-u_j) AND k_j)=k_j], with arbitrary integer shifts u_j and k_j nonnegative. These are binomial parities by Lucas, read via finitely many two-adic digits for negative arguments. Fix a root of unity ζ of order p=2^a d with d odd and d>1. Choose an integer B>=2 with Q=2^B satisfying Q>=2(r+1)/sin(π/d). For every interval I of L consecutive integers,

    |sum_{i in I} (-1)^f(i) ζ^i| = O_(r,p)(L^(1-1/B)).

The estimate is uniform in all parameters of the masks and the interval's position.

## The carry contraction

Expand the sign as a product of (1−2b_j), reducing to intersections of masks. First take an aligned dyadic interval of length 2^m. Its lower m digits are free and its remaining digits are fixed. Process the free digits from low to high, handling the first a directly. Thereafter group them into blocks of B. Each intersection has a carry bit per shift, using ordinary addition by the two-adic digits of −u_j. Once the incoming vector is fixed, the next vector is piecewise constant on the block digit x=0,...,Q−1: each shift has just one carry threshold, hence at most r+1 intervals in common. On this digit the Fourier phase is η^x with η of order d.

If any mask constrains a bit within this block, its allowed x have size exactly Q/2 because addition by a fixed offset permutes the Q block values. The sum of absolute row entries of the weighted transition matrix is then at most Q/2. If there is no constrained bit, sum the geometric phases on each of the at most r+1 carry intervals first. The sum of absolute row entries is at most (r+1)/sin(π/d), again at most Q/2. Combining entries with the same next carry can only reduce this bound. The completion with fixed higher digits gives a terminal vector bounded by one. Multiplying the block bounds and paying a constant for the initial a and final partial block gives O_(r,p)(2^(m(1−1/B))). Split a general interval into aligned dyadic intervals, at most two per length; the positive exponent makes the result a geometric sum. The XOR expansion costs only the fixed factor 3^r.

For d=3 every finite geometric sum of consecutive powers of a primitive third root has modulus at most 1, so Q>=2(r+1) suffices. An integer replay checked 9,600 aligned intersection probes: for the counts x,y,z in the three residue classes the exact squared modulus is x²+y²+z²−xy−xz−yz; every tested probe met the block bound. The transfer argument, not the replay, proves uniformity.

## Sharp Hamming obstruction

For any p-periodic binary target w, let q=2^a be the largest power of two dividing p. In each residue h mod q let θ_h be the fraction of ones of w on that fiber of Z/p. Subtract this fiber mean from the target: its remaining Fourier coefficients all have frequencies of order with a nontrivial odd part. Apply the theorem to those finitely many coefficients and expand the mismatch indicator using signs. Irrespective of the values of f, the mean contribution in fiber h is at least min(θ_h,1−θ_h). Thus

    d_H(f|_I,w|_I) >= (L/q) sum_h min(θ_h,1−θ_h) − O_(r,p)(L^(1-1/B)).

For 001 this is L/3 minus the power-saving error. The zero tape attains L/3 to within one, so the limiting mismatch fraction 1/3 is sharp at every allowed fixed charge cap. This also rules out long *approximate* 001 runs, not just exact ones. It does not identify the decay exponent of a Markov source and does not assert that prime half-gap bits have a nonzero odd Fourier component.

## Archive links used

* [Rule 30 rank Ferrers](https://github.com/eliottcassidy2000/math/blob/cbe249cd3fdd7aef13c1b918ecec94f8033e8552/research/rule30-rank-ferrers.md): keep named neighbor products before the binary rank compression. Here keeping intersections before the XOR collapse is essential.
* [Signed multiplication wedge and paired tournament tiles](https://github.com/eliottcassidy2000/math/blob/cbe249cd3fdd7aef13c1b918ecec94f8033e8552/05-knowledge/results/paired_tilings_multiplication_wedge_20261209/README.md): sign and quotient carry are distinct readings of the same cell. Here carry chooses the matrix entry; the odd phase is summed within that entry.
* [September Ogg–Chowla and triangular-nodal atlas](https://github.com/eliottcassidy2000/math/blob/cbe249cd3fdd7aef13c1b918ecec94f8033e8552/05-knowledge/results/ogg_triangular_chowla_20260927.md): the motivating contrast is a frequency-level test versus an exact invariant. The power saving above follows from a per-block exact carry bound, not a randomness heuristic.

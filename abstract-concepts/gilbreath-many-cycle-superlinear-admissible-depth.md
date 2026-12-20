# Near-top admissible depth can grow faster than any fixed multiple of the cap

For infinitely many growing odd caps H≡2 mod 3 there are **all-prime-admissible** positive half-gap words with height H−2 at depths at least

    (1/log 4 − o(1)) H log log H.

This is beyond any fixed number of triangular traversals. It uses no prime-tuple hypothesis for admissibility, but says nothing about actual consecutive-prime realizations. The smaller endpoint score is not optimized.

## Hold the same wheel phase across many full cycles

Repeat the gap cycle 1,2,…,H. In half-gap offset coordinates one period has sum S=H(H+1)/2, and the offsets in its j-th full copy lie in jS plus the triangular polynomial t(t+1)/2. After multiplying offsets by 8 and adding 1, the sites in r+1 copies lie in the union of r+1 square translates:

    squares + 8jS,  j=0,…,r.

Put m=r+1 and Y=16m²4^m. Choose the odd cap H to be the product of primes from 5 through Y, times either 1 or 5 so that H≡2 mod 3. At every odd prime q≤Y we then have S=0 mod q, and all arms use the same square image. At a prime q>Y where S is nonzero the m translates are distinct. Count common misses by expanding the product of m nonsquare indicators. The empty term contributes q/2^m; at all but at most m roots the product is the exact indicator. For a term supported on k distinct arguments, the [Weil quadratic-character bound](https://web.math.princeton.edu/~nmk/mellin324book.pdf#page=6) gives magnitude at most (k−1)sqrt(q), and the linear terms sum to zero. Thus the number of common misses is at least q/2^m−m sqrt(q)−m>0 by the choice of Y. If S is zero the images coincide again. The modulus 2 poses no obstacle for full gaps. The entire (r+1)-cycle tape therefore passes every prime wheel, and so does each of its subwords.

## Mark one active phase at the long depth

Take n=rH−1, so the desired word has rH gaps and fits in the (r+1)-cycle tape for any starting phase. Its first differences are 1 away from the H→1 seam and H−1 at that seam. After removing the constant 1, further differences are Rule 90 applied to a single impulse per period, scaled by H−2. Across the possible phases, the seam-indicator output at depth n is given by the coefficients of (1+X)^(n−1) in F₂[X]/(X^H−1). It cannot be the zero polynomial: H is odd and greater than one, so X^H−1 has a root ζ≠1 in an extension of F₂ and 1+ζ≠0. Thus some starting phase attains H−2. This is the [cycle seam decoder](https://github.com/eliottcassidy2000/math/blob/3a33d3f41895cab2fd0fbd53559d8b8e3b4ebb2b/research/lagrange-gilbreath-near-top-cycle-walk-mod-three.md), with the common wheel phase enforced before choosing the subword.

Finally log H ≤ O(Y log Y), so log log H ≤ (r+1) log 4 + O(log r). The asserted depth follows as r tends to infinity. The construction is a lower bound, not an upper bound on admissible depth for these caps, nor a proof of the prime-2 wall.
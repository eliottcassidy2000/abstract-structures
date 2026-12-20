# A sharp dyadic ceiling for the top positive-gap height

Let H≥3 be a multiple of 3 and p the least odd prime **not** dividing H. In a positive integer half-gap cone from prime sites above p, a top-height H−1 apex can occur only at depth

    n ≤ 2^(floor(log₂(p−2))+1) − 1.

For every odd prime p≥5 this is exact among all-prime-admissible templates with some cap whose least odd missing prime is p. Sharpness does not assert an actual prime run. This extends the [105-wheel calculation](https://github.com/eliottcassidy2000/math/blob/670a0b949f3349381c434e275497e04e27be96fa/research/littlewood-gilbreath-top-height-lucas-wheel-transfer.md) to arbitrarily large first missing primes, with a much smaller test for fixed H.

**Exactly one short gap.** The top-height criterion forces gaps in {1,H}. Modulo 3 an H step preserves the residue, while a 1 step can only move from 1 to 2 in half-gap coordinates shifted to make the forbidden residue zero. No further 1 can occur. With no 1, the word is constant and its apex is zero. Thus every candidate has form H^k,1,H^l with n=k+l. Its height reaches H−1 exactly when binom(n,k) is odd, equivalently k and l have disjoint binary 1-bits. This follows by applying the difference rule to the single-exception binary tape.

**The least missing prime.** Modulo p, each side of the 1 contains a progression of respectively k+1 or l+1 sites with invertible step H. Thus k,l≤p−2. Let b=floor(log₂(p−2))+1. Since k and l have no shared 1s, their sum also has at most b bits, proving n≤2^b−1. In particular p=5,7,11,13,17 give ceilings 3,7,15,15,15 respectively.

**Exact fixed-cap check.** For any odd test prime q not dividing H set h=H^(−1) mod q. The normalized offset residues are the cyclic intervals [0,k] and [k+h,k+h+l]. If either k or l exceeds q−2 the prime rejects. Otherwise write s for (k+h) mod q in [0,q−1]; the pair of intervals covers all residues exactly when
     
    q−1−l ≤ s ≤ k+1.

Indeed the second interval must contain the entire missing interval [k+1,q−1], so it must start no later than k+1 and reach q−1 without first wrapping (a start inside that missing interval cannot cover its earlier part without covering the full circle). Primes dividing H see only two sites; primes above n+2 cannot reject. This gives a complete admissibility test using k,l and one residue comparison per prime, rather than enumerating wheel paths.

**Sharpness over caps.** Take n=2^b−1, k=p−2, l=n−k. The all-ones n makes k and l binary complements, and 0≤l≤k. Choose H so that H^(−1)≡−k mod p and H is divisible by all other odd primes at most n+2. These simultaneous conditions are compatible by CRT. At p the two intervals start at 0, so their union misses at least one residue. Every other relevant odd prime sees just two residues. Parity causes no issue for full gaps 2 and 2H. Thus these caps give infinitely many admissible top-height templates of exactly the ceiling depth. Actual consecutive primes would require prime tuples with additional composite guards; this argument neither assumes nor proves their existence.
# A single local gate for the remaining near-top cap class

Let H≥6 be divisible by 3, let n≥2, and suppose a positive half-gap tape bounded by H passes the 3-wheel and has apex H−2 at depth n. Then one of these holds:

1. The tape is H^a,2,H^b, with a+b=n and a & b=0. Its smaller endpoint distance to {0,H} is zero.
2. The tape walks on the cycle 1,2,…,H,1, taking unit cycle edges, and its apex is read by Lucas parity of the wrap edges.
3. The tape contains H,H,1 or 1,H,H.

Thus if H>2(n+1) and the smaller endpoint score exceeds n−2^floor(log₂(n−1)), the tape must contain one of the two named triples in case 3. Cofactors, cap phases, and prime adjacency are not being assumed. The bound in the family excluding these triples is sharp even among all-prime-admissible tapes with variable cap divisible by 3.

## Proof

The [ambient-cap reduction](https://github.com/eliottcassidy2000/abstract-structures/blob/b24afa315eb3c5b5c3d89c5f8b6dcff80589a160/abstract-concepts/gilbreath-ambient-cap-minus-two-exact-one-mod-three.md) forces a witnessed H. If row one never reaches H−1, it has cap H−2 and the top-height rigidity theorem makes it binary (0,H−2). Walking from that witnessed H keeps the raw tape in {2,H}. Because H≡0 and 2 is nonzero modulo 3, at most one 2 can occur in an admissible tape, and at least one must occur to give a positive apex. Its indicator propagates by Lucas; the condition on its position is a & b=0. At least one endpoint then has value H.

Otherwise row one contains H−1. If row two does not, its cap is H−2 and again it is binary. The connected row-one walk, now starting at H−1 and using differences 0 or H−2, stays in {1,H−1}. It follows that raw neighbors either differ by 1 or form the wrap pair {1,H}. Since row one is 1+(H−2) times its wrap indicator (that is, entry 1+(H−2)b), later differences implement XOR times H−2. If row two does contain H−1, an adjacent pair of first differences must be {0,H−1}. The only raw triples yielding this are repeated 1 or repeated H adjacent to the opposite extreme. Repeated 1 is excluded by the 3-wheel, leaving exactly the named triples.

For a wrap crossing from lifted coordinate 0 to 1 on a Lucas submask index i, the two endpoint distances are bounded by i and n−i because the walk moves one unit per step. Reverse the tape for a wrap in the opposite direction (complement the submask in n−1). For H>2(n+1) the lift is unique near the wrap and these distances are absolute lifted coordinates. Put B=2^floor(log₂(n−1)). Submasks below B are at most n−1−B, and submasks at least B give upper bound n−B from the other side. The monotone lift
`H−B,H−B+1,…,H,1,2,…,n−B`
attains n−B with its single wrap on i=B. Taking H divisible by all odd primes through n+2 gives all-prime admissibility: measured from the site directly after H, offsets on either side reduce to triangular numbers modulo each wheel prime, whose image has only (q+1)/2 residues. All larger odd primes see too few positions, and the original doubled offsets automatically omit one mod-2 residue. This transfers the sharp cycle bound of [the 2 mod 3 cap class](https://github.com/eliottcassidy2000/math/blob/3a33d3f41895cab2fd0fbd53559d8b8e3b4ebb2b/research/lagrange-gilbreath-near-top-cycle-walk-mod-three.md) to the entire triple-free portion of the 0 mod 3 class. It does not assert any consecutive-prime realization.

# Thue–Morse has sharp phase balance and exactly sparse dyadic pulse addresses

For a fixed anchor, index raw residue bits backwards from that anchor, writing u_n for the bit n places back. The [fold criterion](https://github.com/eliottcassidy2000/math/blob/f8bca4f8ad2cc0d130ab15ba69a86d9e10458cea/research/fermat-gilbreath-dyadic-prime-phase-folds-fault-tolerant-rectangle.md) with dyadic width B and address a uses
    
    q_d = XOR_(c submask a) u_(cB+d), 0≤d≤B.

The aligned output block has an odd entry iff q is nonconstant. Take the synthetic, nonperiodic Thue–Morse tape u_n=popcount(n) mod 2. Its one-bit imbalance on every integer interval is at most two because every aligned pair has complementary bits. Nevertheless for **every** B, the positive addresses that supply a parity pulse are exactly a=2^j−1, j≥1. All other positive addresses have constant fold. These are not actual primes.

Indeed for 0≤d<B, disjoint digit ranges give u_(cB+d)=u_c XOR u_d. At positive a there are an even number of submasks, so every one of these interior values equals XOR_(c submask a)u_c. The endpoint q_B uses u_(c+1) instead. Its difference from the interior constant is XOR_(c submask a)(1+v₂(c+1)) mod 2. The ones cancel. Expand v₂(c+1) as the sum of indicators that c has its bottom j bits all set, j≥1. For a given j there are zero such submasks unless a contains that bottom interval of bits. If present there are exactly 2^(popcount(a)−j) such submasks. The contribution is odd only when a equals that bottom interval, i.e. a=2^j−1.

At a=0, the folded walk is the raw nonconstant tape. At every positive surviving address the endpoint is the *only* disagreement with the common value, and the raw phase-edit distance to an all-even block is exactly one (the outermost endpoint has an exclusive input bit). In the full dyadic prefix of length 2^m, reversing named residues around its terminal index preserves the setup: u_(2^m−1−n)=u_n XOR (m mod 2). Thus the same obstruction occurs at an infinite sequence of anchors of one tape. A direct XOR replay checked 1,530 address-width pairs, a=1..255 and B in {1,2,4,8,16,32}.

This is a precise countermodel to deriving the multiscale pulse supply from excellent one-bit marginal balance. It neither prevents an integer positive even pulse in the real recurrence nor rules out any arithmetic property of the actual prime residue tape.

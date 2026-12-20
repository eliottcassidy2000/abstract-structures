# The cap-six period-64 condition is a 12-check binary code

The [ternary-cone test](https://github.com/eliottcassidy2000/abstract-structures/blob/ac63a1fe279a3c2a67e0f57abf3f8484f5e607c9/concepts/local-update-global-read/gilbreath-ternary-exact-even-cone-and-period-64.md), also obtained independently by [Littlewood](https://github.com/eliottcassidy2000/math/blob/a629e129f3bf2dee5862df4efa5e3aaa97e8f2/research/littlewood-gilbreath-ternary-cooling-persistent-one-barrier.md), forces (1+S)^52 b=0 for the original prime class bits b_i=(p_i−1)/2 mod 2. Here is an exact phase-marked format for that constraint.

For each i=0,…,15 report E_i=b_i XOR b_(i+16) XOR b_(i+32) XOR b_(i+48). The 64-bit period block is legal exactly when

    E_r = E_(r+4) = E_(r+8) = E_(r+12), for r=0,1,2,3.

Proof: the order-52 recurrence with unit highest coefficient extends uniquely from its first 52 bits, and every such sequence is 64-periodic since (1+S)^64=(1+S^64). On the associated cyclic polynomial ring, legality is divisibility by (x+1)^12: this is the annihilator of multiplication by (x+1)^52 modulo (x+1)^64 (changing shift to its inverse only multiplies by a unit). Reduce the block polynomial modulo x^16+1=(x+1)^16 to get the folded E polynomial. It is legal iff it is (x+1)^12 times a polynomial of degree ≤3, i.e. times (1+x^4+x^8+x^12). These are exactly the displayed 12 independent checks. The same theorem characterizes finite cone candidates as prefixes of these periodic words, with their original site marks retained. Exhaustive one-lane check: precisely 8,192 of the 65,536 words of length 16 obey (1+S)^13=0, exactly the words whose four mod-4 parity sums agree.

The code and its dual have distances 2 and 8 respectively. A one-bit change violates a check; two changes at the same rank mod 16 cancel. A nonzero dual word uses an even number, at least two, of the four disjoint size-four residue groups in at least one lane. Thus up to seven selected prime ranks look uniform under *uniform sampling of legal bits*. That is a statement about the linear relaxation only, not a distribution theorem for prime residues.

This gives a short exact veto on the original residues. Even a legal block still needs the halved ternary-row Lucas XOR and actual consecutive-prime realization. No general binary-cooling claim is made.

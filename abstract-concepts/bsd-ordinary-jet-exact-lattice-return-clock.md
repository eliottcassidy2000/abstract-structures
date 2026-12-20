# Exact lattice return clocks for ordinary BSD jets

**Carrier.** The (t)-jet lattice over the (q)-adics, with its original target coordinates. Multiplication by ((q^a+g)^k) has a scalar drift of (ak) in each Smith exponent. The retained mark is the original submodule being tested, not just its dimension or abstract type.

**Move and read.** Remove the drift by dividing by (q^{ak}). The normalized block first returns the entire lattice at power (q^H), with (H) the maximum of (ai+v_q(i)) over (1\le i<t). This gives simultaneously the least period of the full centered Smith spectrum and a return of the named image in the original target. The proof uses the first (q)-power slot that could see a unit binomial coefficient, then tests every marked degree.

**Composition.** The return operator is multiplication by an integral unit. It acts bijectively on ideal packets and on dual annihilators of ideals. Ramified monomial packets split into residue rails; the longest rail sets the least joint period. A fixed downstream linear endpoint map preserves an actual image equality, but can shorten the period it sees.

**Failure case.** The same operator need not preserve an arbitrary marked common kernel. For two binary jets the normalized return is multiplication by (1+g). A constant line then acquires a nonzero marked (g)-coordinate. In the chapter's mixed-family argument one therefore needs the particular kernel, not merely its invariant factors.

**Links.** [Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/b5e4b316f2f24f6fbbf263f3b88ccbe9b1e4f72d/research/nemenyi-bsd-ordinary-jet-sharp-smith-period.md); [clock versus cokernel](../concepts/period-vs-cokernel/README.md); [ramified ordinary packets](https://github.com/eliottcassidy2000/abstract-structures/blob/ba367cdfaf155b3b85f55986ca11b5d6257b9c52/abstract-concepts/bsd-ordinary-block-ramified-jet-clocks.md). This is an ordinary local diagnostic, not verification of the mixed-family transfer, saturation, or BSD rank.

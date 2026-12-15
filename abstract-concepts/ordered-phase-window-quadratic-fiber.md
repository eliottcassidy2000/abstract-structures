# Ordered phase windows and quadratic fibers

**Use when:** an orbit must avoid a forbidden residue for many blocks, and one local rule persists across a transverse phase interval.

In the Gilbreath mixed-periodic submodel, each nonexceptional phase forces one zero-block time. On a constant-sign phase interval, zero at block k is a quadratic equation in the phase. Counting up to two phases per block misses the main saving. Counting on the actual consecutive block interval gives one phase per block on average, up to a Kloosterman discrepancy. A single minority sign therefore changes a near-q² problem into an O(q^(3/2) log q) bound. [Proof and exact one-defect replay](https://github.com/eliottcassidy2000/math/blob/4c889a1de899747e2604ef4f47b2bc7234a10dcd/research/gilbreath_one_defect_periodic_kloosterman_and_exact_zero_gaps_20261215.md).

**What to retain:** ordered block indices, the phase owner's sign interval, and the zero-drift phase (not a root count that can be duplicated at every block). [Bounded integer lifts](bounded-integer-lift-of-residue-paths.md) and the [marked path and jet concepts](../concepts/marked-path-jet-comparison/README.md) are related registers, not proofs of the character estimate. This result does not derive periodicity or flat residues from the prime sequence.

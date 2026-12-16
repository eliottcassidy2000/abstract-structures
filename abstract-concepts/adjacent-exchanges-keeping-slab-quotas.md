# Adjacent exchanges preserving slab quotas

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/107f2804a071acc98c1993e74d8dd86ea58f2876/research/gilbreath-octic-million-width-modular-swaps-preserve-slab-counts.md).

For a selected set of ordered slots, the exchange j→j+1 preserves its cardinality and changes the k-th binomial moment by binom(j,k−1). If the slots are in the same slab, its local count is also preserved. Consecutive or step-two starting residues form a triangular or Vandermonde basis. Reserve physically disjoint pairs before filling the quotas; repeating each residue provides a range of allowed coefficients without rereads or repeated slots.

On two million-width Gilbreath frozen charts, this meets each of the first four nonconstant binomial-moment targets modulo any chosen prime <=359, with exactly specified slab counts. A different subset may be needed for each prime. The step from separate modular tests to one exact integer subset is not implied.

Compare the [projected Newton lattice](projected-newton-lattice-for-unequal-moment-precision.md), and the [eventual integral construction](https://github.com/eliottcassidy2000/math/blob/c52594191f7edd98277bbe8a85b553780a032639/research/gilbreath-four-hole-octic-eventual-integral-jet-construction.md), where more space allows disjoint integer correction gadgets. The next test is a reserve matching sufficiently many high digits at once while preserving capacity.

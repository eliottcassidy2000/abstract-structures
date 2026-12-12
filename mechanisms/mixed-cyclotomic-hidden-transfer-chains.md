# Mixed cyclotomic continuation: hidden paths and shortfall

**Input:** marked permutation modules of occupied prime-power sizes p^a; cyclotomic sheet read at rational precision p^k.

**Exact state:** a transfer monomial keeps its target depth, the minimum cyclotomic cutoff seen along its path, and its cumulative p-adic cost. A surviving monomial's precision budget never exceeds the difference between its current depth and that cutoff. Therefore a hidden transfer can start at any positive level but cannot stay or descend after the first step.

**Sharp detector:** on an increasing path starting from depth-zero reference, add max(0,k−gap) for every gap. The composite is attainable and nonzero precisely when some such path has total shortfall below k. Occupied multiplicities do not change the maximum. On consecutive levels up to a, the hidden ideal has nilpotence index 1+ceil(a/k).

**Relation to the two diagonals:** in an equal-size local chart the hidden corrections square to zero. The same quotient over mixed sizes need not, because its unscaled transfers retain the relative depth of consecutive charts. The remedy is not a stronger local trace by itself; it is carrying the phase cutoff and its valuation through multiplication.

[Full theorem and proof](https://github.com/eliottcassidy2000/math/commit/3ea6e8cc6a50e0b41292485e6b54cd41e49f6855). This is a finite marked-permutation model, not a global shtuka.

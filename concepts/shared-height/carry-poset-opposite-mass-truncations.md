# Two mass truncations break opposite lattice operations

The [donor carry model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a02103ba2087841e6c9d09fa5f2e1e393a53023a/sources/bombieri-lang-donor-all-span-carry-lattice-and-bipartite-count.md) has a distributive lattice in each marked fractional orbit. The [odd-roof model](https://github.com/eliottcassidy2000/abstract-structures/blob/74b04a742462d97a29255f5068e56db8e90ff43c/concepts/shared-height/mixed-radix-odd-roof-sharp-ninth-height.md) optimizes the mass of a signed Bézout certificate. The two meanings of height are different.

**Arc-label mass.** In base 3 and span 3 on the bidirected three-vertex path, the leaves have fraction 1/4 and the middle 3/4 (digits 0 and 2). The middle carry is 0 and the two leaf carries h₁,h₂ are independently binary. Their arc labels are 3h and 2−h, so the total mass is 4+2(h₁+h₂). At cap 6 both singleton lifts pass but their join fails. Meets preserve the cap.

**Optimized Bézout mass.** Use the same bits only to enable extra divisor coefficients. At roof 147, the base row {3,49,147} has mass 17 by the linked odd-roof theorem. Enable divisor 7 with one bit and 21 with the other. Each singleton passes cap 5: 7−2·3=1, or 49−2·21−2·3=1. Their meet is the base row and fails. Joins preserve the cap because old certificates remain available when new coefficients are enabled.

The second example is an explicit auxiliary coupling, not a claim that these divisor gates follow from the Lean source. A source-level transfer must first derive which coefficients a physical carry enables.

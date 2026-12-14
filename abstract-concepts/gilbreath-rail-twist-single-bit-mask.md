# A two-rail twist for the two-phase inverse mask

Extend [the width-nine twisted comparison rails](https://github.com/eliottcassidy2000/math/commit/3558b944003283fcd72956af2e6a0b28d0178c76). Let P=2^h and r=P−1−2^j with 0<=j<=h−2 and r>P/2. Multiply payloads by G=(1+z)^r in F2[z], keeping r raw guard positions to avoid truncation. A nonzero finite payload f has |Gf|=2 precisely when

    f=z^a(1+z^(2^j))(1+z^P+…+z^((ell−1)P))

for a>=0 and ell>=1. Indeed the two monomials of Gf must be spaced by a multiple of P, by multiplicity at z=1, and the factorization follows from Frobenius. Thus the residues in f are exactly a pair separated by ±2^j.

Pair two guarded rails by i↦3i mod P within each P-slot block. It prevents two simultaneous weight-two returns if and only if j<h−2: the transformed pair has difference ±3·2^j, which is ±2^j modulo P exactly when P divides 2·2^j or 4·2^j. In the separating range, both nonzero returns are positive even, and their combined weight is therefore at least six. This gives density 1/2 for detection through five contacts or recovery through two, as an upper bound without claiming optimality away from width nine.

At j=h−2 no odd multiplier separates the families, since every odd multiplier is ±1 modulo 4. This is not a barrier to permutations in general. Within a block the graph of forbidden phase pairs is a disjoint union of 4-cycles. At P>=8, pair those cycles in twos. Send the two opposite vertices of either source cycle to two opposite vertices in its original cycle, and the other opposite pair to two opposite vertices in the other cycle, filling all destinations bijectively in each pair of cycles. Every source edge now crosses between distinct destination cycles, and so is not a forbidden pair. This permutation also separates simultaneous weight-two events. The restriction at P=4 really does hold for the assumed width range vacuously (r>P/2 is not met there).

The distinction is between permitted physical comparisons and the smaller arithmetic family of multiplier twists. These bounds say nothing about the actual number of contacts in prime gaps.

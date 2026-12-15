# Four-arc seam = the first binary Witt carry; exact adaptive price

Shannon’s [mod-4 four-arc seam](https://github.com/eliottcassidy2000/math/commit/662e7733223ab1826bb4468fe26d71473f6a6e08) and the [two-coordinate Witt calculation](https://github.com/eliottcassidy2000/math/commit/cbd34dc23bd20a563f3f683067844b5ab5b000b8) use the **same polynomial**, not just the same count. On four distinct undirected edges, write a,b,c,d for the indicators of the designated orientations. If S=a+b+c+d, then S mod 2 is the low Witt digit, and the high digit of S mod 4 is
`ab+ac+ad+bc+bd+cd`
in F₂. The local report carries both digits; the theorem on full converse collisions uses extra global structure and is separate.

Let the four orientations be free (uniformly for calculating means) and price only linear probes from those four bits, with the low bit s already known. If s is odd, the carry is affine on no codimension-zero piece of that 3-dimensional chart, and its radical is active; two reads are necessary on every input and sufficient. If s is even, the polar rank is still two, but the radical is quiet. Exactly half of the chart can finish after one read, and two suffice for the rest; mean 3/2.

A physical choice of probes makes this visible. First read a XOR b = t. Then c XOR d = s XOR t is known. The contribution to the high digit of each of the two pair sums is zero if its pair parity is 1, and is its first bit if its pair parity is 0. The cross carry is t(s XOR t), now known. When s=0 and t=1, both pair contributions vanish, so stop after one read. Otherwise the still required terms are obtained in a single XOR. When s=1 exactly one pair contribution remains on each branch. Without s, read it first; the resulting means give 11/4, optimal even among algorithms that directly target the *carry alone*.

For several packets of arcs, the identity for disjoint collections U,V is
`carry(U+V) = carry(U) XOR carry(V) XOR parity(U)·parity(V)`.
If neither side knows the other, each must preserve its own parity to support this correction for all possible partners. This is why the same marked bit is needed by Witt addition and by these seam comparisons. It does not by itself compress a bank of seams with dependent orientations, alter the already proved tournament collision classes, or establish absolute shtuka gluing.

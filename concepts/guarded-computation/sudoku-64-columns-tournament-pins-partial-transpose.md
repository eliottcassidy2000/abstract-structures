# Three paired pins: the 64 Sudoku columns and 64 size-five tilings

Sources: [tournament pin-grid convention](https://github.com/eliottcassidy2000/math/blob/main/06-writeups/research-document-for-mathematicians.md) and [mod-9 Sudoku column calculation](https://github.com/eliottcassidy2000/math/blob/32c2eb476541351f55404b50e60e895b71703734/research/sudoku-mod9-polynomial-shadow-and-exact-separator.md). This compares individual column multisets, not independently assignable columns of a full Sudoku board.

## The exact dictionary

In one Sudoku residue class mod 3 there is a clean multiset (all three distinct), or a triple of any one of its three symbols. Assign these to 00 and the three nonzero two-bit words, respectively; the clean state specifies zero canonically, and naming the defective symbols specifies the remaining basis. For three residue classes this is six bits. Write the first bit of each class as the subset a of {1,2,3}, and the second as b. The column is a cell of an 8×8 matrix. Its mod-27 distinctness mask is precisely a ∪ b. Its fiber over mask S has 3^|S| cells, giving totals 1,9,27,27 by the number of bad residue classes.

For a size-five tournament with the base Hamilton path pinned, use the six non-path arcs (unordered labels) 13,14,15,24,25,35. Reverse vertex names i↦6−i **and** reverse all arcs. This preserves the pinned path and acts on free orientation bits by the permutation (13 35)(14 25), fixing 15 and 24, if bits are measured from the transitive reference. Thus use the reflection-orbit pairs (13,35), (14,25), (15,24) as the Sudoku residue classes. A named two-bit state now corresponds to a named pinned tiling. Bits, complete mask and the ordered fiber sizes are preserved by this dictionary. No claim is made that an unrooted isomorphism-class tag recovers the cell.

## Matrix multiplication obstruction: reflection is a partial transpose

In this chart reflection exchanges the row and column bits in the *first two* factors, not in the third. It is neither a row/column relabeling nor full transpose. The distinction is measurable over any field. Take the binary rank-one bank M(a,b)=u(a)u(b) with u(a)=[a₂=0 and a₁=a₃]. After reflection it is supported on a₂=b₂=0, a₁=b₃, a₃=b₁, so its nonzero 4×4 block is a permutation matrix. Rank rises from 1 to 4. This is the sharp factor: compose with full transpose and it becomes partial transpose on only the third bit; a rank-one matrix uv^T is the sum of at most four rank-one matrices after that operation, by splitting u and v on their third bits. Extend by a sum of rank-one terms for rank r. Thus this very natural dictionary cannot transport ordinary matrix multiplication through reflection.

The choice of chart matters. There are exactly three pairings of the six pins that are preserved as a set by this reflection. The two fixed pins must be paired together. The remaining four pins may be paired as their two moved orbits (the chart above) or cross-paired in either of two ways. In either cross-pairing the reflection instead swaps the two residue classes; choosing the first bit of the second class as the image of the first bit of the first class makes that reflection an ordinary simultaneous relabeling of rows and columns. Consequently the rank obstruction is for the reflection-orbit chart, not every possible bijection of the two banks.

## Exact algebra of the mask-only shadow

A binary bank that retains only the three mod-27 distinctness marks has M_f(a,b)=f(a∪b). For any field write Z_{a,S}=[a⊆S] and g(S)=Σ_{T⊇S}(−1)^(|T|−|S|) f(T). Then

    M_f = Z diag(g) Z^T.

Indeed the (a,b) entry sums g over the supersets of a∪b, Möbius inversion. Z is unitriangular in any inclusion-respecting order. Over F₂ this says that the rank of M_f is exactly the number of nonzero Möbius coefficients. Of the 2⁸ Boolean mask banks, exactly binomial(8,r) have rank r; exactly one has full rank, namely f(S)=[S={1,2,3}]. The clean-only indicator f(S)=[S=∅] has rank one. In addition M_f is unchanged by the physical partial transpose above, because switching left and right bits does not change the union mask. This exhibits precisely what the mask can certify and why it is blind to the rank-changing example outside its quotient.

In the row-and-column presentation a 64-state count is not a 64-state multiplication law. The checkable bridge is the marking (paired positions and OR mask); matrix rank depends on whether a symmetry respects the row/column split.

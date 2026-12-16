# The two sets of 64: matrix composition and exact Sudoku stack gluing

The input is the [mod-9 Sudoku column shadow](https://github.com/eliottcassidy2000/math/blob/32c2eb476541351f55404b50e60e895b71703734/research/sudoku-mod9-polynomial-shadow-and-exact-separator.md), not an alternate solver for the [subexponential Sudoku algorithm](https://github.com/archie-mckenzie/subexponential-sudoku). Each residue class a mod 3 has one clean multiset and three defective triples, one for each repeated high digit of a+3b. Label the clean state 0 and the three defective states the three nonzero vectors of F2². Permuting the high digits acts by GL(2,2), so the addition on the four states is independent of that naming. This is a law on states, not ordinary addition of multiplicities.

## The named size-five tournament and the binary matrix

Fix the Hamilton path 1→2→3→4→5. Use its six free chords, paired as (13,14), (15,24), (35,25) in the earlier house convention. One residue class supplies two bits to each pair, giving a bijection with all 64 fixed-path tilings. The zero column gives the all-forward tiling. In the full six-dimensional cube a single arc flip is addition by a named coordinate, not a one-cell Sudoku edit. Arbitrarily relabeling the original five vertices or merging isomorphic tournaments does not preserve this encoding.

Put chord ij in entry (i,j−1) of a strict upper triangular 4×4 matrix N. Then the binary 8×8 block matrix
```
T(N) = [[I4,N],[0,I4]]
T(N) T(M) = T(N+M) over F2.
```
Thus independent flips really do compose by multiplication, in a matrix that preserves the six staircase addresses. The upper block is a map from a second four-dimensional copy to the first; two such maps multiply to zero as 8×8 off-diagonal blocks. Simply taking I4+N does not work: E12 E23=E13 adds an unwanted chord. Integer or Boolean multiplication is not this F2 multiplication.

Compression and the alternative meaning of 8: a 2×3 rectangular block gives a faithful 5×5 binary linear representation, the smallest possible. If an elementary abelian group of order 64 embedded into GL(4,2), any nonidentity element would be I+N with N²=0. If some N has rank two, choose the rank-two square-zero Jordan form. Its centralizer consists of block matrices [[A,B],[0,A]], whose kernel under projection to A has size 16 and whose image in GL(2,2) has elementary abelian 2-subgroups of order at most two; 64 is impossible. If every nonzero N has rank one, commuting rank-one nilpotents have mutually zero products (nonzero equality of both products would force the same image and row line, in which case the product is zero). Thus the N form a linear space of rank-at-most-one maps. Any two independent members must have a common image line or a common row line, since otherwise their sum has rank two. Comparing with a pair that shares only one of these forces the whole space to share that line. The square-zero condition then leaves dimension at most three. Smaller dimensions embed into four by adding identity blocks.

There is also no faithful permutation-matrix model on eight points; the minimum is twelve. For an elementary abelian group, each orbit has size 2^d where d is the codimension of its stabilizer; faithfulness requires the sum of these codimensions to be at least six. Since 2^d>=2d, twelve points are necessary. The three natural four-state pages realize twelve. This rules out using ordinary 8×8 permutation multiplication to express all six independent toggles, not the F2 block model above.

## Exact gluing of three columns in a stack

Write v_j in (F2²)^3 for the three column states of one named stack. Then the necessary and sufficient conditions for simultaneous occurrence in a legal-row, legal-box board passing every mod-9 polynomial column test are
```
v_0+v_1+v_2=0, and the three supports are equal.
```
Support means the set of residue classes with a nonzero state. In each residue the only options are (0,0,0) and the six permutations of the three distinct nonzero states. The additive equation alone falsely allows (0,a,a) for a nonzero; this is where a pure XOR comparison loses the Sudoku rule. Necessity follows from [the stack-conservation law](https://github.com/eliottcassidy2000/math/blob/20de8307debe7d3a39806905380d627ce820fb59/research/sudoku-mod27-five-additive-trits.md): combined high-digit multiplicities are (3,3,3).

For sufficiency write r=3i+j and c=3k+l. Start with the Sudoku symbol (j+k mod 3)+3(i+l mod 3). At any selected stack k and residue a, if the state is nonzero replace the high digit in all three rows j=a−k mod 3 by the high-digit permutation b_l prescribed by the triple. Each affected row still has the same three high digits on that box slice, so row and box legality are unchanged. This modifies disjoint slices, all other columns stay clean if left untouched, and every chosen defective triple has the same polynomial shadow as the clean state. All 7^3=343 ordered triples occur on one stack; all 7^9 occur when independently filling the three stacks. For a fixed first-column state with h defective residues there are 2^h choices for the other two columns in that stack. The 64 first columns therefore split into 1,9,27,27 states with 1,2,4,8 completions respectively. Exhaustive replay of the 343 constructed boards verified rows, boxes and all power sums through degree eight modulo nine.

In tiling language: three such 8×8 matrices must multiply to I, *and* must use the same set of named chord pairs. The second condition is essential. This gives a literal three-way transfer, not just two equal set sizes. It also explains why forgetting the fixed path or fusing chord pairs early can destroy the Sudoku interface; no faster runtime for the referenced solver is claimed.

## Archive transfers

- [The staircase tiling picture](https://github.com/eliottcassidy2000/math/blob/ed52d09dda0173cf8eaaaac55fa9af4b2746c6dd/03-artifacts/explainers/08-tiling-picture.md) supplies the labeled six positions. The rectangular block interpretation turns those edit positions into actual composable operations.
- [Fermat's house chart and Frobenius test](https://github.com/eliottcassidy2000/math/blob/ed52d09dda0173cf8eaaaac55fa9af4b2746c6dd/05-knowledge/results/fermat_64_seam_tilings_27_frobenius_catalan_20261212.md) supplies the pairing and distinguishes abstract pair permutations from physical path symmetries. The Sudoku symbol permutations act on the three nonzero states, not in general by walking literal one-edge edits.
- [Lagrange's 64-seam linear marks](https://github.com/eliottcassidy2000/math/blob/ed52d09dda0173cf8eaaaac55fa9af4b2746c6dd/05-knowledge/results/lagrange_64_seam_linear_mark_budget_20261212.md) show that a linear invariant on an unmarked type can leave consequential pairs unresolved. Here there is a particularly small witness: (0,a,a) passes the linear product check and fails physical gluing.

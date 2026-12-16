# Six switches for two different sets of 64

**Object.** Three mod-9 Sudoku residue classes each have a clean outcome or one of three repetitions. Six free arcs remain in a size-five tournament with a named Hamilton spine.

**Operation.** Give each Sudoku class the Klein four law with clean as zero. Pair the strict four-index matrix slots into opposite edges and identify each pair with a residue class. Splitting the first and second bits gives one cell of an 8×8 square; row OR column is the defect mask.

**What survives.** The two spaces match for XOR. The four 8×8 masks for exactly 0, 1, 2, and 3 defects have binary ranks 1, 4, 4, 8; different Smith factors separate the two middle ranks over the integers. There are 64 addresses, not 64 free bits for a single state.

**What does not survive.** The largest family with unitriangular composition equal to XOR has 16 states and fixes one named residue class clean. Actual symbol edits need at least 12 weighted Hamming bits (or 27 unweighted bits for twice the edit distance).

**Next test.** Keep the matched column-symbol requests of the solver when comparing probes or multiplication, rather than treating the moment fiber as the full Sudoku separator. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/d3d29c3a6240f951ef0151be6836ededc0f36550/research/sudoku-64-columns-size-five-tilings-and-eight-square.md).

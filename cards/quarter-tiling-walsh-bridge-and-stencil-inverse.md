# A tied quarter-tiling bridge carries a character

The source is a four-row marked binary strip. A tied column selects one of the three nonzero characters of the two row involutions. An uncut balanced run preserves the character, with offsets canceling. It frustrates its strict endpoints precisely when their minority addresses fall on opposite sides of that character's split.

Use the commuting cube placement X,Y (row involutions) and Z (next column). After subtracting the base, the full A+B+C−D−E−F+G stencil retains only the double-odd Walsh channel. The swapped A+B−C+D−E−F+G stencil retains all four as first differences or alternating differences. It reconstructs an anchored strip. Unanchored, it forgets only the choice between all-zero and all-one on a constant track: two possible track classes on an odd period and four on an even period.

The binary modular multiplication-table control at modulus 35 keeps the full stencil and its anchored first column unchanged while the cost of the tested bridge drops from 2 to 0. This is an integer stencil, not a mod-two calculation or a statement that the operation descends to unmarked metagraph nodes. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/d01811f37d5567bc00c7d320541b5b939fb9a740/research/heraclitus_quarter_tiling_walsh_bridge_two_stencil_inverse_20261214.md).

# Nine-vertex simply connected tetrahedral stall of integral index one

On named vertices 0,1,2,4,5,6,7,8,9 there is a **34-face maximal proper tetrahedron-closed bank** whose oriented boundaries generate the *entire* integral cycle lattice. Its simplicial two-complex (including all edges) is simply connected. Thus neither a Smith defect nor nontrivial fundamental-group holonomy is necessary for the local failure.

The nine-vertex bank improves the [10-vertex dodecahedral certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798008562217529). Combined with the [seven-vertex no-stall theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/a5c5409243974f0961447433d01e71ed758e57ce/frontier/tetrahedral-closure-seven-vertex-threshold.md), the first integral-span failure is now either eight or nine. Eight is not ruled out here.

## Certificate and origin

Delete face 179 from the maximal bank to get the following proper closed 33-face bank:

    012 018 025 029 045 047 048 057 068 069 079 089 126 127 145 146 156 158 169 178 247 248 249 258 268 456 457 459 467 567 589 678 689

Its tetrahedron intersection histogram for occupancy 0,1,2,3,4 is 16,30,76,0,4. Adding any of its other 50 missing faces closes all 84 triangles; adding 179 only adds itself, yielding the asserted maximal 34-face bank. The following 28 rows have determinant −1 in the integral coordinates on edges not touching root 0, with edges and listed faces in lexicographic order:

    012 018 025 029 045 047 057 068 069 079 089 126 127 145 146 158 169 178 247 248 249 258 268 456 459 567 589 678

The starting point is [Hadamard's integral index-three eight-vertex bank](https://github.com/eliottcassidy2000/math/commit/81a1a3ffbb2fce912fc8ad4d9a623f5d111545e6). Adjoin the new vertex 9 and put ij9 in the bank precisely for the edges ij of H:

    02 06 07 08 16 24 45 58 68

On every known old triangle, H has other than two edges. On every omitted old triangle, H has other than three edges. These are exactly the closure conditions on tetrahedra through 9. The H-tree {02,06,07,08,16,24,45} eliminates the seven new integral directions, using the new root-edge 09. The H-chord 58 has nonzero old ternary holonomy: the oriented cycle 5→8→0→2→4→5 has sum −2 mod 3 in Hadamard's cochain. The chord therefore kills the remaining Z/3. The edge 17 is the sole one-edge extension of H that produces a larger proper closed bank; it corresponds to the added face 179.

## Fundamental-group certificate

Collapse the root-0 star in the presentation. Every oriented triangular relation is then (ij)(jk)(ik)^−1=1, omitting root edges. For the maximal 34-face bank, use each displayed face to eliminate the displayed generator, in this order (each appears just once in its current relator):

    012:12 018:18 025:25 029:29 045:45 047:47 048:48 057:57 068:68 069:69 079:79 089:89 126:26 127:27 145:14 146:15 156:46 158:16 169:58 178:17 179:78 247:24 248:19 249:28 258:56 459:59 467:67

Only x=(58) remains; the nonempty relations are 589: x^−2 and 678: x^3. These force x=1. Hence this bank is simply connected, not just zero in H_1. The bank may have higher homology; no contractibility claim is needed.

## Short replay

Enumerate sorted triples and quadruples of the nine labels. For each quadruple count how many of its four triples are present. For single-face repairs, append the missing face, repeatedly add the last face of each quadruple with three present, and count the fixed point. For the determinant, the row of sorted abc has coefficients +1 on ab and bc and −1 on ac, dropping root edges. Exact fraction-free elimination of the listed 28 rows gives −1. The Tietze trace can be verified by free-reducing after every substitution.

Archive cross-links:
- [Moore binary triple-overlap Fano cells](https://github.com/eliottcassidy2000/abstract-structures/blob/2ce96275618207bf2f6ee740f880f4b0dbb0c20b/frontier/moore-binary-triple-overlap-fano-cell-census.md): attachment legality is a constraint on which named labels coexist, not on an aggregate count.
- [Two-sign lattice comparison](https://github.com/eliottcassidy2000/math/commit/0134a5f70c9c8b55e5262c023cfa6818b114bd16): first eliminate the named tree; the remaining marked relation has actual unit effect on the integral quotient.
- [Square-sum/core-complement gluing through frozen divisor edges](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/aligned-erdos-straus-factor-complement-and-frozen-edge.md): keep the necessary boundary relations fixed while allowing only separately certified extensions. Here a single compatible chord kills the quotient without admitting omitted old triangles.

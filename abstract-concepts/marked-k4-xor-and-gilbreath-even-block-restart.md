# XOR → marked four-vertex tournament → exact even-run restart

**Lookup aliases:** XOR, parity sum, cancellation, second bit, Pascal, Lucas, two routes, four vertices, K4, diagonal reversal, even contact, overflow.

| Ask first | Exact carrier | What can be lost |
|---|---|---|
| Are two bits being added? | [Fixed directed square, marked diagonal pair](https://github.com/eliottcassidy2000/math/blob/f5ae51392ffee679d407304ddf2339e3ca6b5a98/05-knowledge/results/glued_xor_20260921_tournaments.md): signed Pfaffian reads XOR | All four inputs have the same unrooted type and determinant; XOR alone merges 00 with 11 |
| Are we testing an ordered forbidden contact? | [Source/sink four-class wall frame](https://github.com/eliottcassidy2000/abstract-structures/commit/0c59c9e61adfce42316ed7e0636cd5f4bceefa4e): use the ordered pair (wall parity, height-two flag) | Odd triangle count merges the safe and unsafe odd gate states; retain the two slots |
| Is the depth or height itself at issue? | [Odd-base restart and replay](https://github.com/eliottcassidy2000/math/blob/85e0eda73fe1d28e59ac64f439b60200f9cea716/research/fermat_gilbreath_marked_k4_even_block_restart_20261213.md): for a vertical even run, the whole preceding base is odd; pass to (X−1)/2 before gluing | A mod-2 report of the quotient misses real overflow: (1,1,1) and (1,1,5) report the same bit but give heights 0 and 4 |

**Operational reuse:** At dyadic age on an even run, pack the quotient parities of the two base endpoints into the archived diagonal pair. If the claim is integer, do not discard the quotient. On a phase-zero Gilbreath wall, the first departure from the initial odd height reaches the wall unmasked at that exact depth; the full odd base must be constant. Phase one needs a binary quotient wall. No global cap or geometric cover enters that equivalence, and neither condition has been proved for the full prime array.

**Adjacent cards:** [cap-two cut switch and hidden route pair](https://github.com/eliottcassidy2000/abstract-structures/commit/66754c830ac5e6b42a699abfe5dab0b37e71de9d), [marked first contact](https://github.com/eliottcassidy2000/abstract-structures/blob/ac0a2cdfb616e31c7989ec2b631e2ab70a6e9c7f/abstract-concepts/gilbreath-marked-k4-contact-reset.md), [masked all-width inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/37d2053dff357de76e1c29bc5491c8eb5ec07354/abstract-concepts/gilbreath-four-vertex-all-width-contact-inverse.md), [disjoint-cone transport](gilbreath-disjoint-interval-hulls-and-odd-wedge-bridges.md).

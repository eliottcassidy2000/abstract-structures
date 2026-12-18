# A six-gap tape determines its wheel-15 phase

Take positive half-gaps from {1,2,3}. A word is wheel-M admissible if some translation of all cumulative half-gap sites, including the first site, lies in the units modulo M. This is a synthetic restriction and does not assert that a translated word is a block of consecutive primes. The particular map between a half-gap start and a prime start is multiplication by two, a unit for the odd wheels considered.

**Sharp phase recovery.** Every wheel-15 admissible word with at least six gaps has exactly one legal initial site modulo 15. At length five there are exactly two ambiguous words, 13231 and 32123, each with two phases. The number of admissible length-n gap words for n=0,1,... starts
`1,3,7,15,26,38,52,74,110,159,214,273,348,470`.
Its exponential growth rate is the positive root of x^8−3x²−4x−1, approximately 1.364959222. In particular this constraint removes more than changing the starting phase in the prime-3 wheel, whose count is 2^(n+1)−1.

**Proof.** On R={1,2,4,7,8,11,13,14}, join a to a+d mod 15 for d from {1,2,3} when the destination is in R. Two phases differing by s give an entire path in R∩(R−s), since their phase difference is preserved throughout. For s=1,...,7 the initial sets and the maximum path lengths in edges are
```
s  set                 max
1  1 7 13               1
2  2 11 14              2
3  1 4 8 11 13 14        5
4  4 7 13               1
5  2 8 11 14            3
6  1 2 7 8 11 13        5
7  1 4 7                2
```
Negating s gives a translated graph. These maxima can be checked by backward pruning: replace each set by the vertices with an edge to the previous set. At s=3,6 each has just one five-edge path, yielding the listed words.

The labeled graph is deterministic from a given phase. At lengths at least six the phase is also uniquely determined by the word, so the number of words is the total number P(n) of directed walks. Every directed cycle passes through 11 (deleting 11 leaves a DAG), and its possible first-return lengths are six in three ways, seven in four ways, eight in one way, by following the three increments in the graph. Consequently det(I−zA)=1−3z^6−4z^7−z^8 by the directed cycle expansion (no two cycles disjoint). Cayley–Hamilton gives P(n)=3P(n−6)+4P(n−7)+P(n−8) for n≥8, with P(0),...,P(7)=8,12,18,25,32,40,52,74. The graph is strongly connected and return lengths six and seven are coprime, so Perron–Frobenius gives the stated growth for all lengths. The word recurrence follows for n≥14.

**Transfer to the width-six observer.** Keep the [source replay](https://github.com/eliottcassidy2000/math/blob/e53e8e376cc7b96e7ea62d7c767d04968c56c6a3/research/gilbreath-width-six-mod3-admissible-probe-cap.md)'s ten-append deadline, positive alternating probe parities and scheduler, but before forming the initial observation classes reject any word with no wheel-M phase. The replay from cap two upward gives:
```
M       words   fixed  causal  public old right edge
3       127       9       9       8
15       52       7       7       6
105      48       7       7       6
1155     48       7       7       6
```
For reproduction, after the existing input-word test, form cumulative partial sums P including zero and keep the word iff some t=0,...,M−1 has gcd(t+x,M)=1 for all x in P. Call the source find(cap,21,mode) for each cap one below and at the listed threshold. The test restricts the old half-gaps only, not the subsequent probes; probes are not asserted to extend the prime block. This is a different language from the height-five maximum-fiber model.

## Three archive draws

- [Tournament transfer-matrix converse](https://github.com/eliottcassidy2000/math/blob/c44b89e5ac70399cf68a7601470f98f7d9c934d5/04-computation/transfer_matrix_antiaut.py): reversing a path can preserve its report with relabeled endpoints. Here x→−x and reversing the residue walk also preserve admissibility and explain why the two longest ambiguous tape words are reversals.
- [Safe Mahler codes for Collatz](https://github.com/eliottcassidy2000/math/blob/49de77788cf3c8152627b53df41b59a14a3097cc/01-canon/theorems/THM-4654-safe-mahler-codes-contract-collatz-logarithmic-memory-and-complexity-approximation.md): the follower graph supports a constrained language rather than independent digits. Here simultaneous modular starts are tested by a product graph, giving a sharp finite synchronization length.
- [Rule 30's transverse jet barrier](https://github.com/eliottcassidy2000/math/blob/6513270b78434e35114383d277b9f079576606ed/01-canon/theorems/THM-3476-rule30-depth-four-transverse-jet-barrier-and-slack-pascal-atlas.md): its recorded mechanism tests whether a fixed observation depth can see a hidden state. The wheel automaton exhibits the opposite mechanism: every unequal pair of phases is killed by one common finite depth.

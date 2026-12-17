# Odd versus even zero-sum color registers: sharp price regimes

For n≥5 marks summing to zero in an arbitrary additive abelian group, allow singleton and pair-sum reads, with positive prices a and b. Repeated reports are allowed. A universal bank must give Hamming distance d for every group. The following lower bounds on cost per unit distance are attainable whenever d is a multiple of 2n for even n, or 2(n−1) for odd n. They are also the exact fractional prices.

| n | Sharp cost per unit distance |
|--|--|
| odd | min(na/2, n[2a+(n−1)b]/[4(n−1)], nb/2) |
| even | min(na/2, a+(n−1)b/4) |

The odd result extends [the full-block law](https://github.com/eliottcassidy2000/abstract-structures/blob/a0d1f5c16afca93d694b2164204f4f6caf6c39ee/abstract-concepts/odd-color-closed-circuit-full-block-law.md) to arbitrary prices. The even result identifies why simply keeping the full bank no longer works at the same price.

## Odd number of colors

Average over all binary support-two words, and separately over all binary support-(n−1) words. A singleton has hit frequencies 2/n and (n−1)/n; a pair has hit frequencies 4(n−2)/[n(n−1)] and 4/[n(n−1)]. Both linear inequalities must hold for the counts (S,P). The feasible nonnegative quadrant has exactly three lower vertices, attained by a uniform singleton-only bank, a uniform full bank, and a uniform pair-only bank. The first has distance two and the full bank has distance 2(n−1), as proved in the earlier note.

For the pair-only bank the distance is n−1. With support size s from 2 to n−1, the s(n−s) cross pairs hit. In full support the zero-pair graph is a union of cliques of identical order-two values and complete bipartite graphs of opposite values. If disconnected its missing cross pairs number at least n−1. If connected it is either a clique (impossible since n is odd and its common nonzero value has order two), or bipartite (so the within-shore nonzero pairs number at least n−1 for n≥5). Binary support n−1 gives equality. These banks therefore attain the three prices at the indicated multiples.

## Even number of colors

There is now an extra obstruction: the constant nonzero binary assignment has sum zero and every pair sum vanishes. Thus S≥d. Combining with the same support-two average gives
```
S ≥ d,     (n−1)S + 2(n−2)P ≥ binom(n,2)d.
```
The two lower vertices are (nd/2,0) and (d,(n−1)d/4). To attain the second, repeat a block with two copies of each singleton and one of each pair: it has distance 2n because for nonzero support size 2≤s≤n it has at least 2s+s(n−s)=s(n+2−s) hits. This concave quadratic is at least 2n at both endpoints, and the constant binary assignment attains equality. This validates the price over arbitrary abelian groups, not just the binary tests that force it.

At the original Petersen prices a=8,b=6, the mixed bank is optimal in both parities. In the odd case its relative singleton count is one per color; in the even case it doubles. A pair-only bank loses the complete constant direction at one parity and is itself optimal for sufficiently cheap pairs at the other. These are report spaces: the theorem does not assert existence of a physical circuit construction at larger n.

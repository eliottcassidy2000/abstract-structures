# The fourth seam cost has exactly three unlabeled error graphs

For q=2^r≥131,072, the [fourth-cost classification](https://github.com/eliottcassidy2000/math/blob/f8416e4edfe34f887200049f0824c01d35738c7b/research/additive_seam_fourth_cost_two_row_stability_20261213.md) says every board at M₀+3q/4−2 is two row edits of an optimal board. Those rows x,y lie in distinct fibers; each edit is nonzero on the fiber direction K, and both evaluate to one on d=x+y, so their shared edge stays good. The graph of **bad** pairs has exactly three unlabeled shapes, one for each relation between the two edit covectors.

Write k=q/8, p=k/2, h=k/4, and let α,β be the edit covectors. The edited vertices x,y are the unique very high degree vertices: each has bad degree q/2−2, whereas all others have degree at most k+1. Deleting x,y leaves six cliques of size k and two of size k−1. In each remaining clique color a vertex by its two adjacency bits to the edited pair.

| Covector relation | Full cliques with coinciding bits | Full cliques with complementary bits | Full cliques with four equally sized classes | Common neighbors of x,y |
|---|---:|---:|---:|---:|
| α=β | 0 | 6 | 0 | k−2 |
| α≠β, α restricted to K equals β restricted to K | 4 | 2 | 0 | 3k−2 |
| Different restrictions to K | 0 | 0 | 6 | 2k−2 |

In the first two rows each short clique has p−1 vertices of type 11 and p of type 00. In the third row every full clique has h of each type; each short clique has h−1 of type 11 and h of every other type. These descriptors determine the unlabeled isomorphism, since all edges among nonedited vertices are exactly the clique edges. The common-neighbor counts distinguish the three shapes.

## Why the palette has only these cases

On a foreign clique the bit at x is α(z+x) and the bit at y is β(z+y). Their XOR is (α+β)(z+x)+1 because β(d)=1. In either home clique, one of those bits is complemented against the old within-fiber bad edge. When the restrictions agree, α+β descends to the three-dimensional quotient and vanishes on d. Both home cliques therefore have agreeing bits after the complement. Of the other six cliques, all have opposite bits when α+β=0; otherwise four agree and two have opposite bits because the nonzero quotient functional is one on four classes. Each home clique omits exactly the 11 vertex corresponding to the edited row itself. For different restrictions the two nonzero binary functionals on K are independent; every color then occurs equally before the same home-clique deletion.

## Named multiplicities and symmetries

For each fixed K and unordered edited pair in distinct cosets, each nonzero restriction to K admits four covector extensions satisfying value one on d. Therefore the respective multiplicities are
```
4(k−1), 12(k−1), 16(k−1)(k−2).
```
Multiply by the number of kernels [r choose 3]_2 and the number of such pairs 7q²/16. The reconstruction/uniqueness used in the [named-mask count](https://github.com/eliottcassidy2000/math/blob/3fd178358f862088e7baa1c9a300fed3be7aa4a0/research/additive_seam_fourth_cost_mask_count_and_half_signature_20261213.md) means these count distinct masks. In particular, a uniform named fourth-cost mask has the independent-restriction graph with probability (k−2)/(k−1), and the other two shapes split the remaining probability in the ratio 1:3.

Automorphisms fixing x and y permute cliques of each identical palette and then permute vertices inside each color class. Swapping x,y is possible in each graph since the 01 and 10 classes have equal sizes in every clique. Thus the respective automorphism orders are
```
2 · 2! · 6! · ((p−1)! p!)² · (p!)¹²,
2 · 2! · 2! · 4! · ((p−1)! p!)² · (p!)¹²,
2 · 2! · 6! · ((h−1)! (h!)³)² · (h!)²⁴.
```
The disjoint fixed-color clique permutations and the global center swap give the corresponding wreath-product description. Unlike the [second and third levels](./additive-seam-second-cost-exact-graph-bandwidth.md), the fourth level no longer determines a unique unlabeled graph. This classification does not yet determine the optimal bandwidths of the three types.

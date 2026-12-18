# A rainbow clock needs exactly ceil(m/3) marked layers to identify its packing

Use the [all-length interval formula](https://github.com/eliottcassidy2000/abstract-structures/blob/ba166b967b5592f174b52372625f29db1e6a0d46/abstract-concepts/mersenne-rainbow-leave-all-odd-lengths-exact-interval-inverse.md); the same all-length step was independently resolved by [Euler](https://github.com/eliottcassidy2000/math/blob/32d8bea04339cecf7fcd090ca56c4b4c18313ae1/research/tournament-mersenne-all-rainbow-leaves-closed-midpoint-formula.md) and [Cauchy](https://github.com/eliottcassidy2000/math/blob/943903ca8541cafc2fcfad46ebd7623aa7b8702f/research/cauchy-odd-mersenne-every-rainbow-leave-cyclic-interval-proof.md). Normalize h_0=0 and the leave order to start with step 0, of length one. A *marked* layer j means we see its whole midpoint mask and also its omitted pair start h_j. The latter is supplied, not inferred from the mask. Require j=0 to be among the selected layers.

**Marked subset criterion.** A fixed subset J identifies every optimal packing iff in the increasing list of distance exponents there is no run of three consecutive unmarked labels. Therefore the sharp minimum is ceil(m/3). This is an address-selection result, not the number of coordinate probes inside a mask or a claim about unmarked layers. For instance the 127-clock needs three marked layers, and the 2047-clock needs four.

## What a single layer keeps

Read F_0 at the positive even addresses in their natural order. It is exactly a concatenation of constant runs: label i≥1 contributes a block of length 2^(i−1) and bit 1 iff i is even. A maximal equal-bit run has length equal to a sum of *distinct* powers of two, so its binary expansion recovers precisely the set of distance labels in that run. The order inside a run is invisible. Consequently a given mask with run cardinalities r_1,...,r_s has exactly ∏ r_i! normalized leaves. The maximum is (n!)² for m=2n+1; exactly 2(n!)² individual leaves have singleton fibers (the two alternating colors).

Set A(n,r)=r! S(n,r), with S the Stirling number of the second kind and out-of-range entries zero. The number of normalized masks is
`2 Σ_{r≥1} A(n,r) (A(n,r)+A(n,r+1))`.
Indeed same-color run partitions are ordered set partitions, and an alternating sequence has equal numbers of the two run colors (two possible starts) or an excess of one (choose that color). The counts at m=3,5,7,9,11 are 2,14,230,6902,329462, compared with 2,24,720,40320,3628800 full orders.

## Several marked layers

The same decoding works at j after translating by −h_j and multiplying by 2^(−j) modulo N. In the cyclic order rooted at j, we recover ordered maximal runs for the color
`c_j(i) = ((i−j) mod m) mod 2`
on every other label. The absolute h_j also identifies exactly which labels precede j in the rooted-at-zero order: they are its set binary digits, because h_j is the sum of distinct earlier step lengths, strictly below N. So all comparisons involving a marked label are known. For two unmarked labels, if they lie on opposite sides of some marked j, h_j puts them in order outright. Otherwise a difference in their c_j colors puts them in different recovered runs in that layer, whose order can be read in the zero-rooted order (the two labels are on the same side of j).

If the two unmarked labels lie in the same exponent gap between selected indices (or the trailing gap) and that gap has length at most two, they have opposite parity, so layer zero orders them. If there is a gap of at least three, choose two indices of the same parity in that gap. Their c_j colors are the same in every marked layer: m is odd, and the extra parity bit from subtracting j and wrapping is identical for both. Put these two labels adjacent in some leave order and swap them. All marked starts are unchanged; in every marked layer the swap occurs inside a single recovered run and leaves the mask unchanged. The packings are different by the rainbow classification. Finally r marked indices with 0 selected give r gaps, each with at most two unmarked indices, so m≤3r; taking 0,3,6,... attains the bound.


## Faults in a whole marked layer

There is a sharper counterpart to the [adjacent-swap cost in individual triangles](https://github.com/eliottcassidy2000/math/blob/7bbba9d415ad11af52d10bfa9a0620d60f96d236/research/tournament-mersenne-adjacent-swap-exact-repair-distance.md). Here the distance counts entire changed *marked layers*, not replaced progressions.

For two normalized orders, consider every inversion pair of labels i,a (necessarily nonzero). The set of marked layers that distinguish the two orders is exactly the union of the **closed even-length exponent arcs** from i to a: of the two complementary cyclic gaps in the exponent cycle, take the even one and keep both endpoints. To prove this, layer j changes if the set of labels before j changes, which is exactly an inversion involving j, since h_j records that set. If no inversion involves j, its start is unchanged. In the cyclic order rooted at j, its mask changes precisely when an inversion joins two different colors: the recovered ordered monochromatic runs keep all relative orders of opposite-color pairs, and reordering without any such inversion can only permute labels within runs. The wrap in c_j gives the even-length arc rule. Conversely taking two adjacent labels in a leave order and swapping just those realizes any single arc. So the minimum distance of a selected bank is the smallest number of selected marks in such an arc. It suffices to check arcs of two steps (three successive labels) whose endpoints are nonzero: every longer even arc contains such an arc.

Consequences for fixed observers that include label zero:

| Required fault guarantee | Minimum marked layers |
|---|---:|
| Clean | ceil(m/3) |
| One erased whole report | m−floor(m/3) |
| Two erasures, or one wrong whole report | m |
| Three erasures, or one wrong plus one erasure | Impossible |

For one erasure the omitted labels on the path 1,...,m−1 have spacing at least three, and cannot include both endpoints because of the triple (m−1,0,1). For a path of length m−1 the ordinary spacing maximum is ceil((m−1)/3). If m≡2 mod 3 that maximum forces both endpoints (the arithmetic progression from 1 by steps of three), and loses one; in the two other residues a maximum can avoid that conflict. This gives floor(m/3) omissions. Distance three requires selecting every label, since the eligible triples cover the exponent cycle. Full distance is only three because a two-step arc can be the sole difference.

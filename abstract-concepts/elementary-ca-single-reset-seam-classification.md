# Which elementary automata have the Rule 30 seam construction?

This is an all-rule comparison for the [Rule 30 spatial seam permutation](https://github.com/eliottcassidy2000/abstract-structures/blob/b2368ae9acda38781236c714fbb18a02cfac1585/abstract-concepts/rule30-spatial-boundary-permutation-nonaffine-eight-clock.md); see [Rowland's diagonal analysis](https://www.complex-systems.com/abstracts/v16_i03_a04/) for the original clock setting. It is a finite temporal-word model, not a classification of single-impulse center columns or a prize solution.

## Exactly eight directed rules

Require that for the recurrence w_(t+1)=f(u_t,v_t,w_t), the preceding word u is always determined pointwise by v,w, with no restriction on those two words. This is precisely left permutivity, so f=u XOR g(v,w) for one of the 16 truth tables g. For each of the two middle bits v, the map in w is either constant (reset) or bijective (identity or flip).

- No reset bit: each cyclic old-middle word v makes the sweep reversible, so there are zero or two consistent output words, never exactly one.
- Both reset bits: the spatial transfer is everywhere unique and there is no excluded constant seam.
- Exactly one reset bit: let c be the other middle bit and C=c repeated P times. For every v≠C, a reset fixes one output phase; sweeping forward gives exactly one output word. At v=C there are zero or two. The resulting map (u,v)→(v,w) gives a bijection from pairs with v≠C to pairs with first component different from C. A path from (C,z) must end at (Γ(z),C). Define Γ(C)=C. As before this gives a permutation, commuting with cyclic time rotation and compatible with exact word repetition.

There are exactly 8 rules in the last case: 30,45,75,120,135,180,210,225. If the opposite spatial direction is also admitted, their eight distinct mirrors are 86,101,89,106,149,166,154,169 respectively. The complement of every state conjugates (30,135), (45,75), (120,225), (180,210). The following table uses one representative from each pair in the original orientation, and lists cycle length: count, including the virtual fixed seam.

| Rule | P=2 | P=3 | P=4 | P=8 |
|---|---|---|---|---|
| 30 | 1:4 | 1:5, 3:1 | 1:8, 2:4 | 1:16, 2:4, 8:1, 56:4 |
| 45 | 1:2, 2:1 | 1:2, 6:1 | 1:2, 2:1, 12:1 | 1:2, 2:1, 12:1, 60:4 |
| 120 | 1:2, 2:1 | 1:5, 3:1 | 1:2, 2:5, 4:1 | 1:2, 2:9, 4:3, 8:5, 14:4, 16:2, 96:1 |
| 210 | 1:4 | 1:8 | 1:16 | 1:256 |

At every P, Rule 210 is exactly the identity seam: its g(v,w)=(1−v)w. Thus from (0,z) with z≠0 the unique next word is 0, and the labeled path is (0,z)→(z,0). Rule 180 is the complemented case. In contrast, the other three classes already fail even **arbitrary** affine recoding at P=3, not just equivariant recoding. For 30 and 120, five fixed points cannot be the solution set of a binary affine equation. For 45, the two fixed points permit conjugating any candidate affine map by a translation to a linear one. A binary linear map on dimension three cannot have order six: a primitive third-root block consumes two dimensions and is semisimple, leaving at most one dimension, insufficient for a nontrivial unipotent block. These are the earliest unrestricted affine obstructions, since all permutations on fewer than three binary coordinates are affine. For equivariant conjugacy the obstruction propagates to every multiple of three by restricting to words fixed by the third power of the time rotation. The earlier eight-phase obstruction remains valid for dyadic clocks.

Exact replay: for each clock P let R(w) be the cyclic right rotation of the bitmask representing one forward phase in each coordinate. For each v≠C enumerate all w; store w under u=R(w) XOR g(v,w), applying g pointwise. For each z≠C follow the pairs from (C,z) until the second entry equals C, then decompose Γ into cycles. This is a finite comparison of ambiguity at a spatial seam; the special constant words encountered by the physical initial condition remain separate data.

# Exact sevenfold count rays with equal common-tail reversal budgets

The [finite budget census](https://github.com/eliottcassidy2000/math/blob/9c2435ef5caf198835be02e1a1bf56c43e47f8be/research/heraclitus-chan-pak-common-tail-exact-prime-sevenfold-pairs.md) finds both overlap and disjointness between the marks required at p and at 7p. Here a whole exact ray can be synchronized at the same exhibited budget, even with just one marked tail in each construction.

For every r≥1, the following pairs of strong tournaments have counts H and exactly 7H:
```
reversed arcs      words (the variable block is 0^r)                 H
7                  101101 0^r 11010    / 10010011 0^r 110010       945·2^r−11
6                  1111   0^r 10000010 / 10101    0^r 1010001000   2865·2^r+85
```
The first three members of the seven-mark ray are prime on the smaller side: 1879, 3769 and 7549, giving 13153, 26383 and 52843 on the larger side. The six-mark smaller count is always divisible by five. No claim of minimal reversal budgets, nor of infinitely many prime values, is made.

## General splice law

Write P(u) for the binary value of the prefix u, ℓ(u) for its final bit, and Z(v)=Σ_{j:v_j=0}2^j, indexing from the left at zero. Let H be [the complete common-tail path observer](https://github.com/eliottcassidy2000/math/blob/b4e94f6e1bd067c4d84bf6f806d4fd3604f769dc/research/weil-chan-pak-one-marked-tail-exact-count-and-dyadic-clock.md), which starts at one and adds the current prefix plus the previous bit at every zero. For nonempty u and r≥1,
```
H(u 0^r v)= A(u,v)·2^r+B(u,v),
A(u,v)=P(u)(1+Z(v)),
B(u,v)=H(u)+H(v)−1−P(u)+ℓ(u).
```
The inserted zeros contribute P(u)(2^r−1)+ℓ(u). Each suffix zero with index j adds an extra P(u)2^(r+j), beyond the H(v) contribution. The first suffix bit has previous bit zero, so there is no further cross-boundary adjacency term. Mark count is wt(u)+wt(v) independently of r. The words begin with 1 and end with 0, so each board has the spanning cycle through the transitive prefix and then the common tail.

For the seven-mark pair the registers (P(u),H(u),ℓ(u),Z(v),H(v)) are (45,15,1,20,19) and (147,33,1,44,37). Thus the ordered coefficient pairs are (945,−11) and (6615,−77). The six-mark pair registers (15,1,1,190,99) and (21,9,1,954,607) give (2865,85) and (20055,595). Direct full-path subset DP agrees at r=1 for all four words, giving (1879,13153,5815,40705) respectively. Primality for the three displayed smaller counts is by trial division.

The earlier [one-mark-prefix sevenfold ray](https://github.com/eliottcassidy2000/abstract-structures/blob/f98dd66f0379b9be5fe86b356889ece679345e32/abstract-concepts/chan-pak-common-tail-exact-sevenfold-rays.md) had three versus five reversed arcs. Allowing a general prefix exposes both the full constant correction and the independently additive mark budget, so exact pairs no longer require the two budgets to differ.

## Archive parallels

- [Fugacity and the odd-cycle independence complex](https://github.com/eliottcassidy2000/math/blob/4f35d18bb29f9272ba48009d0aa536ae0acf7847/07-reflections/fugacity-axis-five-points.md): an evaluation is an exact projection, not the coefficient vector. Here comparing just H for one block length is likewise weaker than comparing both affine coefficients.
- [The Lonely Runner covering residual catalogue](https://github.com/eliottcassidy2000/math/blob/99accd67d6208d088f6daa20168eca200b70bd1d/07-reflections/every-reformulation-of-the-covering-residual-is-equivalent-the-map-is-complete-klein-S300.md): equivalent witnesses did not squeeze the last bounded-ratio tile. Here the fixed-budget filter is kept separate from the exact-count filter, rather than relabeling residue hits as solutions.
- [Collatz procedural parity strategy atlas](https://github.com/eliottcassidy2000/math/blob/4bacd5097d6465f0633d5360ab724404930da4b4/05-knowledge/results/collatz_procgen_20260922_synthesis.md): its bounded-lookahead classes keep the word restrictions explicit. Here whole families share an exact count relation because the splice preserves two coefficients and one mark budget; it does not transfer any Collatz descent statement.

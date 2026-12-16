# A shortest square spill lives on exactly two root classes and cannot lift its table seam

Start with Littlewood's [exact opening at k=10](https://github.com/eliottcassidy2000/math/blob/52199e977256a04b91c4c0680ffeddd28100a443/research/littlewood-collatz-first-spill-exact-fresh-rival-lengths.md): the shortest fresh rival at the first spill takes 53 shortcuts, on precisely m≡37,885,225 mod 8·3^14. It is already known that this progression contains a square compatible with the 19 seam. Here is the full square fiber, its two alternating square-root steps, and an obstruction at the next modulus.

## Full square fiber at the optimal time

Write m=r² and take r>0. The guards are r odd, r≡0 mod 19, and r²≡37,885,225 mod 3^14. The coefficient is 1 mod 3, so starting with ±1 mod 3, each root lifts uniquely at each step: the change of r² under r↦r+j3^e is 2rj3^e modulo 3^(e+1), and 2r is a unit. At 3^14 the roots are **535453 and 4247516**. Combining with r≡19 mod 38 gives exactly
```
r ≡ 29,233,267   or   152,519,555     (mod 181,752,822).
```
Thus the published square witness is the *least* positive square parameter with both marks; this is not just one sufficient progression. The root period is 38·3^14, four times shorter than the sufficient modulus 19·8·3^14: every odd r has r²≡1 mod 8. The stated period is fundamental: a nontrivial translation preserving two residue classes would exchange them and be half the period, which is odd and cannot preserve odd roots. Both classes give 53-step joins by the prior exact compiler, not by the local square test.

## Exact square alternation and the seam incompatibility

At aligned row i let X_i=u_i+5=8^(k−i)9^i m. Pair the auxiliary arm with shifted height 2X_i (its actual magnitude is 2u_i+5). Then X_(i+1)=(9/8)X_i. Since m is odd, at least one shifted height is a square at any row **iff m itself is square**, by prime valuations. In that case exactly one is square on every row. It is the main arm when k−i is even, the double when k−i is odd. The square roots of the chosen heights alternate multipliers **3/2, 3/4** or the reverse, depending on the starting parity. Each pair of steps has root multiplier 9/8. Neither *unshifted* height on these late large lanes is a square: R²−5 is square only at R=3 (factor the difference of squares), and 2R²−5 has residue 3 or 5 mod 8. A square mark therefore identifies which lifted coordinate is meant, not an extra Collatz meeting or a square-sum graph edge.

For the primary modulus M_i=4X_i−19 and its lifted double N_i=8X_i−19, the 19 seam is equivalent to 19|m. If m is a square (or any perfect power of exponent ≥2), that forces 19²|m, hence
```
M_i ≡ N_i ≡ −19  (mod 19²)
```
on **every** row. Each individual modulus has valuation exactly one: neither can exhibit even the isolated depth-two phase of the [general 9/8 seam](collatz-nine-eight-spill-stable-reverse-tree-and-aliquot.md). This obstruction is stronger than the two arms merely failing to have deep valuations at the same time. It is compatible with the ten equal-entry layers, which only require the order-19 gcd.

The minimum 53-step receipt by itself does not force this shallow behavior. At a selected row i, solving 4·8^(k−i)9^i m≡19 mod 19^a, a≥2, gives one class mod 19^a, with valuation v_19(m)=1. Its modulus is coprime to 8·3^14, so it meets the optimal reverse progression exactly and with relative density 19^(−a) among allowed m. This class cannot contain a square. Replacing 4 by 8 describes the analogous deep contact on the doubled arm. Those two classes are disjoint for a≥2.

## Archive transfers

- [Fixed diagonals in half-tiling square complexes](https://github.com/eliottcassidy2000/math/blob/14a2f1134f788d0c82db18ca22ef0d6e7cf9e079/07-reflections/the-halftiling-is-the-sigma-fixed-diagonal-of-a-leftright-square-complex-abelian-so-not-yet-a-good-LTC-opus-20260701.md): a symmetry may select a restricted visible slice; it does not identify the whole square. The alternating square here is a selected shifted coordinate.
- [Consecutive-power pivots and Pell matchings](https://github.com/eliottcassidy2000/math/blob/445b3d949a13e7c092531eb8a5328a7ee2fa3b56/05-knowledge/results/consecutive_power_pivots_pell_matchings_and_parity_chords_20261209.md): an exact square test is a squarefree-part constraint; changing which integer is tested can change the geometry entirely.
- [Ogg, triangular numbers and the Chowla carry](https://github.com/eliottcassidy2000/math/blob/a5a94232e75d8a07123dfadb2c7fc90109b50b0c/05-knowledge/results/ogg_triangular_chowla_20260927.md): retaining or removing a small fixed term can change a parity or valuation register. Here the translation by five and the affine table intercept nineteen must both remain named.

This extends the square mark at a proved minimal join length, not the range of Collatz convergence.

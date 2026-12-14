# Catalan fibre residues and the shared-allocation bisection

The [central period lattice](https://github.com/eliottcassidy2000/math/commit/60e90267072410b1916258a46d1659991e5975db) is a local fact. After dividing the two large widths by the Catalan factor, simultaneous zero loss is exactly a sign flip across each shared shore edge modulo 2k+1. An odd cycle forces that component's residue to zero. With width intervals inside the deep central chamber, connected components give an exact modular mass test.

With two sufficiently large widths in opposite nonzero residue classes and a balanced mass constraint, a regular shore graph has exact optimal lost value equal to a positive scalar times its minimum number of edges left uncut by a bisection. The lost amount is determined by true chart rounding and can grow linearly over disjoint pairs of odd cycles even though every chart separately attains zero loss at some width pair. Private triangle-center lifts realize any triangle-free shore graph in an actual one-page host. The representation concerns restricted allocation, not the extremal gap in [Erdős #600](https://www.erdosproblems.com/600).

[Proof and odd-cycle replay](https://github.com/eliottcassidy2000/math/blob/c35c3442513f629b848578fd4dc0747d0bc742e5/research/erdos600_catalan_shared_fibre_residues_and_bisection_20261213.md).

### Weighted Catalan local decoder

[Signed cycle-space loss decoder](https://github.com/eliottcassidy2000/math/commit/3948f8509eb8dd028d587e343643394f56f3bac3) solves the exact weighted marked chart cost on small-cycle-rank hosts. One odd chord per nonbipartite component fixes the root rather than adding a check. Remaining checks and the bipartite imbalance give g·p^(β−o) states. This does not settle the unrestricted threshold gap.

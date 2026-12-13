# Panel safety beyond pairs

Two jointly balanced character panels are safe for normalized contraction when their joint read is uniform on an affine subspace. Extending this rule to many registered reads of one address requires testing the *whole* joint read, not just its subpanels.

[Binary classification and replay](https://github.com/eliottcassidy2000/math/blob/09365f93fd8ef7e63ee3f3d266dcd9950b73db20/research/littlewood_binary_panel_local_safety_high_arity_obstruction_20261213.md): if all proper subpanels are safe but the whole r-read is unsafe, all proper reads are independent and the only obstruction is the top parity coefficient. It first occurs on 2^(r+1) addresses, with a half-integral coefficient. One nonlinear registration, adding a hidden bit product to the visible parity, suffices. More generally d−r bits are the sharp loss on a 2^d address bank under the proper-panel conditions.

The pattern is the Fourier analogue of a minimal residue obstruction: every proper restriction passes, yet the joined object violates a condition not represented by any proper subset. These are structurally parallel failure modes, not the same combinatorial object.

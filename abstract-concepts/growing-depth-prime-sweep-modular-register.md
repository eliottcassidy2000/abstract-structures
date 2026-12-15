# A growing-depth prime sweep can use a smaller odd register

[Proof](https://github.com/eliottcassidy2000/math/blob/30a35433fb2e93ae1ecb6e5342d300476f7ee755/research/weil_gilbreath_growing_depth_modular_sweep_and_affine_stencil_margin.md).

**Carrier:** actual consecutive full gaps, absolute-difference rows at depth of order sqrt(log log X), and named distances separated into dyadic channels. Reduce distances modulo a prescribed odd prime q of size (log X)^α. A mesh of spacing (log X)^β, β<α<1, retains full named rank within each channel on almost every start and under small simultaneous site perturbation. It reads residues, not integer distances or wrap counts.

**Counting bridge:** in the short offset box, a nonzero stencil coefficient is invertible modulo q. A prescribed set of S forbidden residues costs a factor O(S/q) in the offset menu. If the coefficient sum is nonzero, impose the residue on the base prime instead and run the same Bonferroni sieve in that progression; q is smaller than every sieving prime. Structural equalities are still separated by their dyadic labels.

**Boundary:** uniform in a prescribed q in the growing band, not a small fixed prime. Averages may choose good primes after seeing the window, but that is a separate quantifier. This does not bound the prime-2 wall.

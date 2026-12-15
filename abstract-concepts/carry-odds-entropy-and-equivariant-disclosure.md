# Carry odds, entropy, and equivariant cell labels

[Exact entropy and replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c4fda6e23e2503dbee13859168f2cffaefcf16e3/notes/two-sided-shear-strong-odds-entropy-tensorizes.md) · [Fiber-affine Newton code criterion](https://github.com/eliottcassidy2000/math/blob/bffa35cedf6642089dc587391198da4392948a47/research/witt_fiber_affine_returns_exact_mixed_newton_code_criterion_20261215.md).

**Carrier and tradeoff.** An original cyclic middle register has disjoint extreme left/right tails. A disclosure cell needs at least k neutral digits per digit of either tail to cap conditional carry odds at 1/k. Ordinary antitonicity (k=1) favors separating the two tails in the entropy optimum. Every integer k≥2 favors pairing as many tails as possible. The entropy bound is additive even against nonlinear joint reports, by applying the single-site entropy lower bound in the chain rule.

**An extra equivariance test.** If cyclic unit translation must permute the cell labels on the full middle register, then the partition is by residues modulo some divisor h of the register size q. In fact the cell B containing zero is a subgroup: for x in B, B+x is the cell at x and hence is B; all other cells are its cosets. The exact tail test on each residue class t of size q/h is then
```
(k+1)l_t+r_t ≤ q/h  and  l_t+(k+1)r_t ≤ q/h,
```
where l_t,r_t count the two extreme tails in that class. For q=6, one digit in each tail, and k=2, unrestricted disclosure allows three cells (one four-element group and two singletons). Equivariance permits only two cells: parity works; residues modulo three or six have too few neutral digits. Thus even a move that preserves a complete Newton code cannot be assumed to preserve an information-optimal disclosure partition.

**Next source check.** A [canonical carry comparison](https://github.com/eliottcassidy2000/translations/blob/715a0f260e2471a9a84559c5fc40e2cd00c24e8a/absolute-shtuka/released-measured-shear-and-canonical-carry.md) may have equivariance at one address; it does not imply that a fixed selected X-row undergoes this permutation. Check whether actual retained marks factor through the specified cells and whether the transport preserves their labels, separately from the evaluation-code test.

# Valuation-strip transfer: saturate a board that no cell can saturate

**Object.** An additive-order grid of doubling orbits with named nonzero coordinate signs. For two index-two prime towers with coprime doubling clocks and immediate growth, every axis cell has two colors and every interior cell four.

**Move.** At the coordinate being lowered, use two inputs of maximal order with opposite leading signs. At the retained coordinate all equal-order sign combinations are admissible over each prime considered. Two upper cells therefore send as many pairs as the bottom cell has slots, with target labels freely prescribed. Three full cells disappear; the only remaining computation is the corner with exponents mod three. The orientation of the equality matters: opposite signs are required for two maximal inputs, equal signs for a maximal input and output.

**Transfer to try.** Look for this move when an invariant fails in every isolated cell but a three-cell strip has divisible load, especially when a source can choose any target in a strictly lower filtration. This differs from [lifting over one multiplicative kernel](schur-short-route-prime-power-lift.md), which distributes a relation within fibers, and from [cube-root packets](cube-root-schur-perfect-matching-criterion.md), which require a complete local match. Delayed order growth can hide additional phase information; the sign rule alone cannot then certify a cross-level relation.

[Proof, three oriented corner templates, and independent replay](https://github.com/eliottcassidy2000/math/blob/9bacd162a2ee58f34923a90031eb954596621afe/research/schur-two-index-two-prime-towers-exact.md).

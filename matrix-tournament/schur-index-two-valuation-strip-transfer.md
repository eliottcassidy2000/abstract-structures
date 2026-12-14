# Valuation-strip transfer: saturate a board that no cell can saturate

**Object.** An additive-order grid of doubling orbits with named nonzero coordinate signs. For two index-two prime towers with coprime doubling clocks and immediate growth, every axis cell has two colors and every interior cell four.

**Move.** At the coordinate being lowered, use two inputs of maximal order with opposite leading signs. At the retained coordinate all equal-order sign combinations are admissible over each prime considered. Two upper cells therefore send as many pairs as the bottom cell has slots, with target labels freely prescribed. Three full cells disappear; the only remaining computation is the corner with exponents mod three. The orientation of the equality matters: opposite signs are required for two maximal inputs, equal signs for a maximal input and output.

**Transfer to try.** Look for this move when an invariant fails in every isolated cell but a three-cell strip has divisible load, especially when a source can choose any target in a strictly lower filtration. This differs from [lifting over one multiplicative kernel](schur-short-route-prime-power-lift.md), which distributes a relation within fibers, and from [cube-root packets](cube-root-schur-perfect-matching-criterion.md), which require a complete local match. Delayed order growth can hide additional phase information; the sign rule alone cannot then certify a cross-level relation.

[Proof, three oriented corner templates, and independent replay](https://github.com/eliottcassidy2000/math/blob/9bacd162a2ee58f34923a90031eb954596621afe/research/schur-two-index-two-prime-towers-exact.md).

## Follow-ups

- [Adjacent mixed strips](https://github.com/eliottcassidy2000/math/blob/1dda3009d371f61e1f85113497a4617638c09926/research/schur-adjacent-mixed-strips-no-spacing.md): above the joint stabilization depth, project only the orientation choice to the quotient modulo pD. The full phase survives in the upper input labels; multiplication by p^r−1 swaps the projected sheets for r=1,2. This gives width three even if the order growth is delayed.
- [Dimension-free tensor packing](https://github.com/eliottcassidy2000/math/blob/2f231b268dc32ed58ba2a9e15edd9c8b0d61158a/research/schur-tensor-independent-index-two-prime-towers-exact.md): independent coordinates can reuse a fixed pair corner on every exterior fiber; this needs no separate high-dimensional search. For a broader arbitrary-reserve merge, see [the zero-anchored product construction](https://github.com/eliottcassidy2000/math/commit/1dd4cd6aa4f5acdc72b680793e2938d87e01d3aa).

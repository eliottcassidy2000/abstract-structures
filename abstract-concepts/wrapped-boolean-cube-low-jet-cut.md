# Wrapped Boolean cube, unwrapped jet

- **Carrier:** a width-P cyclic low register in characteristic two, P a power of two, coupled to a named high row.
- **Mark:** low origin c, translation r, and the high labels A and B on the nonwrapped and wrapped parts.
- **Move:** If L and W are the two parts, retain the exact contraction A⊗L+B⊗W. Rewrite it as A⊗(L+W)+(A+B)⊗W, or use the symmetric form. The full shift is z^(r−c)(1+z)^c, so in jets at z=1 its order is exactly c.
- **Read:** count the remaining rank below a chosen low jet order, plus the lost dimension. A wide physical footprint can be invisible in all the retained jets.
- **Defect:** the split correction only disappears when the high labels really agree. Two physical boundary columns must be paid for even after the jet change. A local jet vanishing gives neither an arithmetic route exclusion nor a global descent.
- **Composition:** aggregate repeated high labels by XOR before taking a support graph. A second cutoff on a Newton basis of the high coordinate can expose the shared discrepancy.
- **Scope:** [proof, width-8,192 separation and replay](https://github.com/eliottcassidy2000/math/blob/e3d287720b0a5f6e3e4c65e8abd4e74824b982d6/research/gilbreath-prime2-hall-dyadic-jet-cut.md). A companion to [guarded computation](../concepts/guarded-computation/README.md) and [missed interaction](../concepts/hidden-mixed-direction/README.md), not an identification with mixed-characteristic arithmetic tensors.

# Six pentagon choices: XOR checks, distinct integral defects

[Proof and 64-case audit](https://github.com/eliottcassidy2000/math/blob/c52332a61cc3e28500e633a2ab5d11b58a4c409a/research/petersen-pentagon-transversal-smith-all-64-cases.md). Choose one pentagon from each of Petersen's six complementary pairs. Relative to a coherent Platonic choice, six switch bits determine the bank. Its pair-intersection discrepancies are exactly the complete-graph cut of those bits; all checks hold precisely for the two coherent choices.

For k switches let ε be the sign vector. The direct incidence lattice is {v: ε·v ∈ (3−k)Z}. Thus successive layers have genuine defects mod 3, mod 2, none, then one exact rank loss (and reverse again). The constant-shift complement affects only one quotient direction: all six-label difference directions already come from differences of two faces sharing an edge. At 5 the Gram read always hides ε, but this is an artifact except in the balanced layer where the direct rank has already fallen.

Use this to distinguish the 64 binary addresses from the extra lattice marks they do or do not preserve. It is not an identification with the size-five tournament metagraph tilings.

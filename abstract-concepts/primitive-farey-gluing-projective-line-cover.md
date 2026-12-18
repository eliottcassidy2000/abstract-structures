# Primitive Farey gluing as a projective-line cover

- **Carrier:** an integral decomposable rank-two Plücker vector, its saturated row plane, and an oriented sublattice of index given by the gcd of the minors.
- **Mark:** each named column occupies a direction modulo each prime dividing the index. Intrinsically nonprimitive columns are fatal before any choice is made.
- **Move:** choose a direction for the mod-p kernel. It must be unused, and the resulting cyclic prime-power quotient gives the higher lifts.
- **Read:** index p^e contributes p^(e−1) times the number of unused directions. Prime factors multiply by CRT.
- **Defect:** every triangle or every proper face can use a different unoccupied direction; a full projective line cover leaves none for the entire diagram. Coherent Plücker relations do not eliminate this defect.
- **Composition:** increasing an existing prime exponent adds lifts but cannot change feasibility. A new prime can veto feasibility but needs at least p+1 chosen columns. At 144→1440 the new five-way residue prime needs six directions, including infinity. More precisely, the total count multiplies by twice the number of unoccupied directions over F_5.
- **Scope:** exact rank-two integral atlas. Compare [coherence versus cost](../concepts/coherence-vs-cost/README.md) and [marked lattice](../concepts/marked-integral-lattice/README.md). This is not global descent in mixed characteristic, nor a Collatz feasibility test.

[Proof and Hermite checks](https://github.com/eliottcassidy2000/math/blob/4027a39ffb8d9590c197a5add24a682569d12a2b/research/farey-primitive-frame-count-projective-line-cover.md).

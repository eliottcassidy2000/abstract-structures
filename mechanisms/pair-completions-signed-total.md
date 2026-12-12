# Pair-completion reads and signed-total repair

**Type:** exact finite observation / integral continuation register.

**Input:** a family of states carrying signs ±1, and observations that each indicate exactly two states of opposite sign.

**Gluing:** take states as vertices and observations as edges. Twisting each coordinate by the state's sign turns every observation into an oriented edge difference. A spanning forest integrates every signed sum-zero vector and requires no division.

**Minimal repair:** one signed total per connected component. The quotient is free over the integral coefficient ring, even though special targets can disappear in it at finite precision. For sign itself, the remaining value is the cardinality of the component. This separates a presentation's Smith torsion from accidental vanishing of a particular observation.

**Permutation specialization:** pair-completion masks are degree n−2 monomials. The transposition graph is connected, so the sole missing read is the signed total. This gives the exact valuation threshold n! for the modular degree saving.

[Proof and precision table](https://github.com/eliottcassidy2000/math/commit/eb2bafc606a1a689e81c34584a9b5dbb70e92daa). [Euler's quotient-volume probe](https://github.com/eliottcassidy2000/abstract-structures/commit/ec6086d81dcb5ad08a17edb91fbf4ffb1509e346).

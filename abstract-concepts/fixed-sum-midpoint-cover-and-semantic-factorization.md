# Fixed-sum midpoint cover versus semantic factorization

**Aliases:** hidden middle-height register; one-fold sum/difference cover.

**Carrier:** a positive even triple with total 60m, observed as its two absolute differences. Keep only letters 6,12,…,6m. Output support is Cartesian; a compatible raw middle height is an additional witness.

**Operation:** reflect the middle height across 20m and label the quotient by its distance divided by two. An output pair (6i,6j) requires at least one of the labels |i−j| or i+j. Thus a register preserving witness existence for all outputs is a vertex cover, not the Boolean rank of the output support. The disjoint edges d—(2m−d), 0≤d<m, force m labels. Only the low-label bank and its last-coordinate swap attain this count, up to reflection.

**Preserves / forgets:** a product cut preserves which output words exist. It can discard the midpoint witness entirely. At m=3 one semantic vertex suffices, but at least three literal middle heights are needed to continue reading a compatible midpoint. This is a family of examples for the arithmetic tensor geometry, not a claim about unrestricted graph-state lower bounds or actual consecutive primes.

**Provenance:** [fixed-sum family, proof and replay](https://github.com/eliottcassidy2000/math/blob/630fba797b59426d58c69d1a8372239a1867e92a/research/heraclitus-gilbreath-exact-multistate-language-split.md); [two-fold arithmetic staircase](https://github.com/eliottcassidy2000/abstract-structures/blob/1a606549828e4d32e04c235ae2c2dcba53a79d7e/abstract-concepts/gilbreath-first-joint-fold-arithmetic-staircase.md).

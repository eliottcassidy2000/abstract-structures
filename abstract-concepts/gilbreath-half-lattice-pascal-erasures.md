# A half-lattice writes one round of arbitrary Pascal erasures

This extends [Hardy's guard-free parity rail](https://github.com/eliottcassidy2000/math/commit/3140496c8a79dfd8e46a4224110857ade32e26b7) and uses [the marked Rule 90 error perspective](selfridge-rule90-single-error-correction.md). An exact arithmetic statement about real tapes, not a model of the prime-3 wall.

Let the marked parity consist of a+B b_j with b_j in {0,1}, B>0. Put the interleaved inputs y_j in a+B/2+B Z. Write D for adjacent absolute difference and Δ for adjacent XOR on the compressed rail. Let e_j be 1 exactly when y_j is the midpoint a+B/2. After two original ticks the marked rail reads
```
B · ( (1−e_j) · (b_j xor b_(j+1)) ).
```
If the endpoints agree their output is zero. If not, their midpoint is the only permitted interleaved input strictly between them, and gives zero; every other interleaved input lies outside the interval and gives B. The masks e_j can be prescribed independently: use a+B/2 for erasure and a+3B/2 otherwise. On an original XOR zero the mask has no effect.

**No further erasures are injected.** Every level-one input is in B/2+B Z, since each original neighboring pair joins different residue classes; the absolute sign preserves this coset. Every level-two input, on *both* rails, is consequently in B Z. The marked rail now has binary heights 0,B, so Hardy's exact lattice quotient applies thereafter. At even depth 2k≥2 its bits are
```
Δ^(k−1) ((1−e) · Δb).
```
In terms of the unperturbed output Δ^k b, the error is the Pascal evolution Δ^(k−1)(e·Δb). Thus the residue shift is a one-time programmable write, not a recurring defeat of the exact quotient.

**Classifies uniform offsets with immediate lattice return.** More generally take all interleaving inputs in a+δ+B Z with 0≤δ<B. The offsets 0 and B/2 are the only ones for which two ticks give a B-lattice on the marked parity for every binary input and every allowed opposite rail. Sufficiency at δ=0 is Hardy's result, and at δ=B/2 is above. Necessity follows just from the allowed consecutive triple (a,a+δ,a+B): its output is |B−2δ|, a multiple of B in [0,B] only at those two offsets in [0,B).

**What is recoverable.** Suppose an infinite one-sided compressed input b is known and only finitely many effective erasures occur. At a known even depth, comparing the observed rail to the predicted unperturbed Δ^k b determines the effective erasure mask uniquely. In fact the forward adjacent XOR operator is injective on finitely supported words: a nonzero input's rightmost 1 survives at that position, with all entries farther right zero. This gives a triangular backward decoder and identifies the last effective erasure directly from any of the later rails. On a bi-infinite rail, a single erased mismatch gives the translated Pascal row of depth k−1, not an arbitrary black-box disruption. The actual mask is unknowable on XOR-zero edges, and a finite crop can lose the rightmost witness. No claim is made about such crops without boundary conditions.

## Keeping both rails

Allow the two outside half-lattice values as distinct marks. Each active edge points toward the farther marked endpoint. The complementary rail is its mod-two indegree vector: one parity constraint per active component, unique orientation on a padded finite path and two orientations around an active cycle. Both rails are binary at the end of the write. [Joint programming classification](https://github.com/eliottcassidy2000/math/blob/29a072c617ae2af2f679932e453068f290969a94/research/gilbreath_half_lattice_joint_rail_orientation_parity_20261214.md).

## Joint wheel constraint

The unit-gap adaptive writer pays an extra magnitude on the complementary rail. At 3, a fixed unit marked half-gap and arbitrary zero words force B≡−2 mod 3, and each nonzero multiplier is then divisible by 3. An isolated one makes both adjacent complementary heights at least 2B, so the second rail cannot stay binary. A unit half-gap placed immediately **outside** the programmed region does not have this obstruction: scale all three internal symbols by the wheel and start them in a unit phase. [Exact formula and proof](https://github.com/eliottcassidy2000/math/blob/44af62d3f4da6d5917b7275fe7756cf142e72812/research/gilbreath_two_rail_unit_gap_ternary_obstruction_20261214.md).

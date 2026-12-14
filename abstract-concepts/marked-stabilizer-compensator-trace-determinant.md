# Check a new mark on the old stabilizer

**Carrier.** A coordinate point in a cyclic normal-basis module, with one primary block for each irreducible factor of the tame rotation polynomial.

**Mark and move.** Preserve the old mark (trace of the frame generator), then allow only those coordinate changes. To test a second mark (frame determinant), look at the image of the *remaining point stabilizer* on that mark, not the image before imposing trace. Close under the Frobenius sign before forming its quotient.

**Read.** A missing nontrace block can absorb every determinant change. A missing trace block can no longer absorb it because its residue is already pinned. If every nontrace block is active, joint marking divides each trace atom by the determinant sign-quotient size.

**Defect and scope.** The second mark is redundant in pure characteristic-power degree and does not generally name individual mixed-degree cycles. The exceptions, including the wild exponents, are classified in the [proof and replay](https://github.com/eliottcassidy2000/math/blob/7941f67ae73cfcf833c9177038e6d745b7c86948/research/frobenius_joint_trace_determinant_new_single_cycles_20261214.md); over F₆₄/F₄ there are 12 three-cycles that neither mark can name by itself. This is a finite coordinate result, not projective or absolute descent.

**Composition.** See [the existing gcd rule](../cards/marked-ray-escape/frobenius-necklace-normal-basis-change-orbits.md) and [ramified Frobenius](../concepts/ramified-frobenius/README.md). Compare the [crown page holonomy](https://github.com/eliottcassidy2000/each-problem/blob/66887bd87ff786380d59cf77a18f04fcbf3f72bd/erdos-600/crown-page-holonomy-exact-counts.md): local frame moves erase selected defects, but the leftover stabilizer determines whether a global return survives.

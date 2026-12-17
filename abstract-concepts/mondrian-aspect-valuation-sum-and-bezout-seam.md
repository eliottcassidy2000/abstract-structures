# A product collision becomes a valuation sum; near-square becomes determinant one

For an integer equal-area rectangle tiling with distinct tile widths w_i and area A, normalize its two coordinate gcds first. A positive integer rescaling (a,b) is strict precisely when a/b is not in {A/(w_i w_j): i<=j}; diagonal pairs forbid squares. This finite product bank can be stored as the sum of two marked prime-valuation vectors. A prime absent from the bank, present in the stretch ratio, escapes every collision at once.

On a canvas whose primitive chart has sides gU,gV with gcd(U,V)=1, signed deviation from square is g(Ua−Vb). The determinant-one solutions to Ua−Vb=±1 form two arithmetic families of stretches. Existence of infinitely many strict minimizers follows for every chart with distinct widths, since only finitely many ratios are forbidden and neither family repeats a ratio. Whether *all* positive solutions are strict is a finite exact test. On the 24-tile witness all pass and g=24.

This combines the [frieze read](frieze-rectangle-wedge-certificate-versus-alternation.md) with the [aliquot valuation guard](aliquot-24-fan-no-third-landing-valuation-closure.md): the determinant prices deviation; the named product bank checks collisions. It is not a theorem about combinatorial minimum tile count.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/6864cb83be279dbe19a7e6c6f4cf1242a236c865/research/mondrian-24-aspect-exclusions-and-24-unit-seam.md)

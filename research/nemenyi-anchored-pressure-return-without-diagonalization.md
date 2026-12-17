# Keep the pressure anchor: the marked return does not require diagonalization

The [actual Neményi loop construction](https://github.com/eliottcassidy2000/math/blob/9023bd46a188bbd2fcff25311589170f79705d70/research/nemenyi-pressure-pentagon-realizes-marked-hurwitz-return.md) gives an anchored scale loop H=[[ρ,0],[η,1]] and a pressure translation U=I+E₂₁. Its diagonal frame divides by ρ−1. The return calculation itself can stay in the original anchored triangular frame.

## Return versus splitting

Work over any commutative ring with ρ a unit and η an element. Put A=U and B=U⁻¹H. The double Hurwitz crossing conjugates both factors by H⁻¹, preserving their product H. Since H⁻¹ E₂₁ H=ρ E₂₁, the m-th first factor is I+ρ^m E₂₁, independently of η. In particular the named mixed tensor coefficient in the original frame is still ρ^m. Over Z_p, with ρ=1+p^s (s≥1 for odd p and s≥2 at 2), the exact marked period modulo p^N is p^max(0,N−s). Both loops and every crossed factor are integral whenever η is integral. No change of pressure anchor is required.

In contrast, changing the pressure coordinate by a multiple b of the amplitude changes η by a multiple b(ρ−1). Thus an integral anchored scale matrix can be diagonalized by such a shear exactly when η belongs to (ρ−1)Z_p. The residue of η in Z_p/(ρ−1) is the exact splitting obstruction. With finite η-valuation e the unique rational shear eliminating η has denominator exponent max(0,s−e). The two facts do not conflict: the return is independent of the extension entry, whereas splitting the pressure and amplitude *reads* that entry.

## Meaning for the archived real net

The algebra can be carried universally in Z[ρ,ρ⁻¹,η]; substitution of the real loop parameters recovers the marked pressure matrices without dividing by ρ−1. A specialization ρ↦1+p^s, η↦u in Z_p gives the same return law for every u. **This is not a canonical specialization of the actual real pressure integral η.** The real construction alone has not supplied a preferred p-adic value for that anchored number. It does identify exactly what no longer needs to be paid to compute the clock, and what still has to be supplied to build an integral comparison of the physical anchor.

The two transports are carried by the same marked cyclic triangles as in the archived construction. Their associative rebracketing leaves the anchored matrix intact; projecting to the scale or diagonalizing first loses the extension class. This is a precise instance of the archive's [Fibonacci matrix versus scalar lines](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/golden_petersen_nemenyi_integral_pentagon_20261209.md), not a result about global shtuka descent.

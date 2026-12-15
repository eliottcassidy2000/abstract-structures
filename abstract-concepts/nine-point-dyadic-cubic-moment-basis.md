# Nine-point dyadic cubic moment basis

**Use this when:** a local moment problem asks for the first three powers, all taken on the same multiset. Over the 2-adic integers, the moment curve (z,z²,z³) additively generates every target triple of common parity in exactly nine points uniformly. Eight do not cover (0,4,2). The same optimal statement holds modulo 2^k for k≥3.

**Mechanism:** the lowest mixed bits determine the odd count. Two choices of the mod-4 occupancies can preserve those bits and select the seed bit of 2U−W. Three different mod-4 residues then give the three independent affine directions of the normalized lift. Do not invert the three power sums separately: the corrected cubic row is essential. At eight points the missing odd-count residue forces a parity recursion; at nine it becomes possible to choose eight odd entries and one even entry.

[Proof, eight-variable scope, and sharpness](https://github.com/eliottcassidy2000/math/blob/55ba85fccd430ac764d26f21f095f0fbc520c313/research/ramanujan_roth_eight_slip_mixed_moments_table_free_lift_20261215.md). This is an exact local moment-basis theorem and not a global Roth estimate, Pell solution, or Pollock representation result.

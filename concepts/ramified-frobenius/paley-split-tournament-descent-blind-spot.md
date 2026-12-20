# Paley root marks detect the elliptic trace, but splitting can erase descent

**Scope.** Exact finite-field claims for odd q ≡ 3 (mod 4). The construction translates a good Euler factor; it does not prove rational rank equality.

## Three anchors and the orientation histogram

In the Paley tournament on F_q, put u → v when v−u is a nonzero square. For the monic split cubic f(x)=∏(x−r_i) with distinct roots, mark the three vertices r_i. Away from the marks put s_i(x)=+1 when r_i → x and −1 when x → r_i. Then

    a_q = q+1−#E(F_q) = −Σ_x χ(f(x)) = −Σ_{x not marked} s_1(x)s_2(x)s_3(x).

Indeed, y²=f(x) has 1+χ(f(x)) solutions over each x and there is one point at infinity. Each of the eight three-bit attachment cells is therefore a contributor to the signed tally. If the order of the field and the internal labeled tournament of the marks are given, this degree-three Walsh coefficient is also the only new parameter of the histogram. The constant coefficient is q−3. The singleton i is −Σ_{j≠i} χ(r_j−r_i), by deleting the other roots from a zero character sum. The pair ij is −1−χ((r_k−r_i)(r_k−r_j)) for the third root k. The sum over the full field in the pair formula is −1 since (x−r_i)/(x−r_j) bijects the punctured domain onto F_q minus 1 and the removed quadratic multiplier is a square. Invert the three-bit Walsh transform to reconstruct the entire histogram. Reversing all three ports reverses the cubic coefficient; do not identify converse panels if the sign is needed.

## Same rooted tournament, different good-prime factors

Take E₅: y²=x³+5 and E₃: y²=x³+3 over F_7. Their cubics are irreducible: the nonzero cubes modulo 7 are 1 and 6, not 2 or 4. The character sums are −1 and 5, so the traces are 1 and −5 (the group orders are 7 and 13).

In F_343 take c³=2 with c of order 9; this exists since 9 divides 342 and 2 generates the order-three subgroup. In particular c is a square. Multiplication by c is a Paley tournament automorphism and carries the three roots of x³=2 to those of x³=4. So the **entire** root-marked tournaments are isomorphic, not merely the attachment histograms. Their extension traces agree: a_{7³}=a_7³−21a_7=−20 in both cases. The same marked isomorphism persists over every odd-degree extension of F_343. No inspection of the split tournament alone can recover the missing base-prime factor.

Mark the base Frobenius x↦x⁷ and the ambiguity disappears. On the roots of x³=2 it multiplies by 4, and on x³=4 by 2. Under the above identification these are inverse rotations of the directed anchor triangle; no automorphism of that triangle conjugates a rotation to its inverse. There is also a decoder with less data: retain the Frobenius-fixed vertex set. For any irreducible monic cubic over F_p with p≡3 (mod 4), in the Paley tournament on F_{p³} the three signs on any Frobenius-fixed vertex coincide. Their product is the common sign, and χ_{p³} restricts to χ_p (the extension has odd degree). Thus subtracting the one-port counts on the fixed set recovers a_p. Internal anchor Frobenius detects this concrete collision; the full fixed-set prescription gives a general decoder for irreducible cubics.

## Connections from the archive

- [Paley five-cycle incidence](https://github.com/eliottcassidy2000/math/blob/b771cb742b197f05b2eac3746709773a59bde634/01-canon/theorems/THM-309-five-cycle-design-paley.md): an unordered pair can be moved to any other pair by translating and scaling by a square, choosing the order of the pair first. The relevant claim here is only this symmetry, not two-transitivity on *ordered* pairs. It explains why an unmarked or unordered pair-incidence count will not recover the signed three-anchor moment.
- [Runner-1 positional bound, HYP-6390](https://github.com/eliottcassidy2000/math/blob/512dabdacdce439a947652dbf7d5571ae7da72b8/05-knowledge/hypotheses/INDEX.md): two cover statistics do not share an extremizer. The analogous test here is to optimize or compare only after naming whether the read is a base trace or its cubic extension.
- [Chan–Pak determinant/output twist](https://github.com/eliottcassidy2000/math/blob/d75235417a4e932d1bd45039b9853508d5c42aef/05-knowledge/results/chanpak_prime_parity_inverse_20261122/OUTPUT-TWIST.md): an available sign is not automatically the sign of the desired output. Here the lost coordinate is an explicit Frobenius rotation, and the fixed-set mark supplies a decoder.

## Relation to the linked rank manuscript

The [December 19 OpenAI preprint, introduction](https://github.com/openai/math/blob/82134501e62799757b9ca899d24403885c3dd1bf/preprints/The-rank-conjecture-of-Birch-and-Swinnerton-Dyer-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L214-L235) starts with the exact same local input, #E(F_p)/p at the center. It asserts the rank equality for elliptic curves over Q, not the general leading-coefficient formula. The root-mark construction supplies local polynomials 1−a_pT+pT² where the decoder applies. It does not move the Euler product to its center, establish an analytic order of vanishing, or produce rational points.

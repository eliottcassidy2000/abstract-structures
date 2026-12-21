# Exact degree with several coprime field clocks: the period-21 split is strict

This combines [Principia's public parity-readout test](https://www.principia-math.com/api/ws/files/4cd1d1f9eb8fdfd3a700882096546c7e#page=3), [Hadamard's several-clock finite reduction](https://github.com/eliottcassidy2000/math/blob/b16d679a8525b76593223e7f459401a2dc05a2ac/research/hadamard-principia-collatz-effective-multiple-field-clocks.md), and the [one-clock exact degree formula](https://github.com/eliottcassidy2000/abstract-structures/blob/db7198ce5ae8d04ba80070cf4ce6712d68f2973d/abstract-concepts/collatz-periodic-parity-exact-minimum-mixed-clock-degree.md). This theorem concerns recognition of a **specified periodic tape**, not whether Collatz orbits have such a tape.

## The finite partition rule

Write the exact period as 2^v m, m odd. To find the minimum degree with at most s coprime field circles and the ordinary binary counter:

1. Partition the prime-power factors of m into at most s groups with products m_i>1. Set r_i=ord_(m_i)(2). Discard partitions in which any two r_i have a common factor.
2. Use CRT to write the tape as f(j₁,…,j_s,b) with j_i mod m_i and b mod 2^v. For each unit relabeling of each j_i, and each cyclic phase of b, take the joint Fourier expansion in the j coordinates over a common field containing roots of the specified orders.
3. For each nonzero amplitude A_e(b), price the mode by
     
       deg_b A_e + Σ_i popcount(e_i(2^(r_i)−1)/m_i).
     
   Take the greatest cost among the nonzero amplitudes and minimize over the choices above. For m=1 only the binary phase search remains.

To see necessity of the partitions, if the full clock periods are M_i=2^(R_i)−1, their pairwise gcd is one, and the actual odd part m divides their product. Every prime power of m lives in just one field, and r_i divides R_i. The gcd identity for two M_i shows that the r_i are already coprime. On each full product of nonzero-field circles, the tape depends only on the grouped residues and the low v clock bits. Fix arbitrary values in a field that contributes no odd period, and fix the higher binary coordinates; these restrictions do not raise degree. Unit phases of the field generators are enumerated once for each group; the starting powers merely rescale the amplitudes.

On the full product the monomials in the field variables and Boolean clock bits form a basis filtered by the sum of the binary exponent weights and the clock degree, by the Frobenius-linear representation and dimension count. Restrict to all field inputs nonzero, then reduce exponents in each variable modulo M_i, choosing exponents 0,…,M_i−1. Only the extra exponent M_i changes, becoming zero, so weight cannot increase. The resulting polynomial extends the Boolean tape with no hidden smaller-degree alternative: on any zero input the extension reduces to averaging over the corresponding nonzero circle, an odd-size sum of binary values. The exact degree of the reduced polynomial is thus the minimum for that product chart. When R_i=h_i r_i its exponent word repeats h_i times, so increasing a field width cannot improve the price. The minimal widths realize the desired partition because they are pairwise coprime.

## A named mixed-mode witness

Let γ have order 21 in F₆₄ and use the tape
     
    f(t)=Tr_(F64/F2)(γ^t+γ^(5t)).
     
The two distinct primitive Frobenius orbits [1] and [5] both occur, and the tape has least period 21. In one field, lift the exponents by multiplying them by 3. The two primitive orbits have respective weight 2 and weight 4, and a unit power can only exchange the orbits, so the minimum degree is **4**. In the split chart m₁=3,m₂=7, the CRT exponents of a mode e are e mod 3 and 5e mod 7. The first factor costs one bit per nonzero exponent. The two projected primitive orbits in the second factor have binary weights one and two, and a unit can only exchange them. Hence the minimum is **3**. The reduction uses a genuinely mixed tape, not a period-seven word with an unused period-three register.

This distinguishes “larger field with the same single clock” (cannot help) from “factor the physical odd clock into coprime groups” (can strictly help). It does not show that any actual inverse-fibre pattern forces a growing number of clocks or that a hypothetical Collatz counterexample admits a bounded number.

## Three historical bridges

- [Cyclotomic Boolean clocks and Berggren phase](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/01-canon/theorems/THM-3364-cyclotomic-boolean-clocks-berggren-t4-xor-and-crt-phase.md): the zero mode alone loses position; here every named Frobenius orbit has a distinct contribution to the degree certificate.
- [Digit memory across bases](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/digit_memory_all_bases_20261103/PROOFS.md): a periodic weighted rule and an exact digit envelope can represent different data. Here the product phase is preserved and only the exponent representatives are shortened.
- [Gcd-period projective charges](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/01-canon/theorems/THM-1226-gcd-period-projective-charge-obstruction.md): pairwise period compatibility is a separate gate, not an automatic product. Here it tells which prime-power groupings are even available for the degree minimization.

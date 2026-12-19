# Sharp Pollock repairs on a shared jump clock

The [separate split-depth tests](https://github.com/eliottcassidy2000/math/blob/3596f50a5c7d4ba2e73e2179bd24d32be886b2d7/research/riemann-pollock-sharp-jump-split-depth-compatibility.md) let the sharp tetrahedral and octahedral families choose their jump d independently. What if they must use the **same d**? Their old centers need not coincide.

The only odd primes p≠3 that can divide both old norms at a common d are **13, 547627, 2123137**. Each has exactly one common first digit, and there is no common second digit. The three first digits can be imposed simultaneously with d≡0 mod 54, giving infinitely many paired actual repairs in the separate charts.

Write A_c=d(56d²+36d+c), G_c=28A_c²−1296A_c+139968, with c=16 (tetrahedral) or c=19 (octahedral). Multiplying by 54² converts the old norm to G_c. At p=7 the outer polynomial has one root, nonzero; for both A values to equal it would give 3d=0, impossible. For p∤42 and any common root modulo p^e, the two A values differ by 3d, a unit: if d vanished modulo p, G_c would be 139968 mod p, with prime divisors only 2,3. Subtracting the two norm equations and completing the square gives
    A_16+A_19=324/7,   49d²=−97200  (mod p^e).
The first equation is 112d³+72d²+35d=324/7. Eliminating the cube and square gives
    −10884685d = 7000668  (mod p^e).
Consequently p^e divides
    49·7000668²+97200·10884685²
    = 11518304384054534976
    = 2^6·3^5·7²·13·547627·2123137.
The three listed odd candidate factors are prime (trial division to their square roots); their exponents are one. Substitution verifies the roots below. The two derivatives are nonzero at each, so the next digit in each law is unique and the digits differ.

| p | common digit d0 | tetrahedral next digit | octahedral next digit |
|---:|---:|---:|---:|
| 13 | 11 | 2 | 5 |
| 547627 | 397505 | 376548 | 448546 |
| 2123137 | 6004 | 1712293 | 949740 |

The table can be verified directly: G_16(d0)=G_19(d0)=0 mod p and G_c(d0+p·digit)=0 mod p², with G'_c(d0) a unit. The fixed-jump condition is substantial: the two charts may each lift to all depths if the d clocks are separate, yet a shared clock stops after one digit. This is not a restriction on arbitrary unrepaired centers or on Pollock representations outside the sharp families.

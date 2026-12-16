# Exact diameters of deletion-proof Gilbreath catalogues through depth five

The [base-d exponential obstruction](https://github.com/eliottcassidy2000/math/blob/d538ec6bb2fa55d37bed1590c919a15653df53e3/research/gilbreath-subsequence-template-diameter-and-mixed-orientation-barrier.md) determines the exponential base. Here are the exact intercept, multiplier and finite exception through depth five.

Let K≥d+1; catalogue labels are increasing integers x_0=0<x_1<...<x_(K−1), and **every** increasing d+1-subsequence must have strictly positive signed differences at all depths, equivalently the positive gap row and strictly increasing comparisons through depth d in the absolute-difference array. The least diameter is:

| depth d | number of labels K | diameter |
|---|---|---|
| 2 | K≥3 | 2^(K−1)−1 |
| 3 | K≥4 | 1+2·3^(K−3) |
| 4 | K=5 | 15 |
| 4 | K≥6 | (13+44·4^(K−5))/3 |
| 5 | K=6 | 31 |
| 5 | K≥7 | 11+52·5^(K−6) |

The all-decreasing comparison pattern has the same diameter by reflection. If labels must share a congruence class modulo M, multiply by M. This is the initial catalogue's diameter; it is not the optimal span of the prime subset actually selected by the sieve and does not certify Gilbreath's wall at 2.

## Lower bounds

If K=d+1, use x_d=Σ binom(d,j) Δ^j x_0 with each Δ^j x_0≥1 for j≥1. Equality uses x_i=2^i−1. For d=2, (0,x_i,x_(i+1)) gives x_(i+1)≥2x_i+1 everywhere.

Set a=x_1, b=x_2, c=x_3. We always have a≥1, b≥2a+1; whenever used below c≥3b−3a+1. These constraints come from the first triple and first quadruple, padded on the right where needed. At d=3, every choice (0,a,x_i,x_(i+1)) gives x_(i+1)≥3x_i−3a+1. Its fixed point is F=(3a−1)/2. Starting at b, both F≥1 and b−F≥2, proving the formula.

At d=4 and K≥6, the quadruple (0,a,c,x_4) can be padded on the right, giving x_4≥3c−3a+1. Every quintuple (0,a,b,x_i,x_(i+1)) gives x_(i+1)≥4x_i−6b+4a+1. Its fixed point F=(6b−4a−1)/3 is at least 13/3. Also x_4−F≥(21b−32a+13)/3≥44/3. Iterate from x_4.

At d=5 and K≥7, the same quadruple can be padded by x_5,x_6; (0,a,b,x_4,x_5) can be padded by x_6. Consequently x_5≥4x_4−6b+4a+1≥12c−6b−8a+5. The six-label constraint with first four labels 0,a,b,c gives x_(i+1)≥5x_i−10c+10b−5a+1. Here F=(10c−10b+5a−1)/4≥(15a+29)/4≥11, and x_5−F≥(100b−151a+59)/4≥(49a+159)/4≥52. Iterate from x_5.

## Exact witnesses; checking every deletion

Use the initial segment of the following sequences. At d=3 start 0,1,3 and continue 3x−2; at d=4 start 0,1,3,7,19 and continue 4x−13; at d=5 start 0,1,3,7,19,63 and continue 5x−44. For single subsets at d=4,5 use 2^i−1 instead. The sequences have increasing successive gaps.

For any such sequence, the early coefficient part of a signed binomial difference of order 2,3,4,5 is minimized at the earliest possible labels, before its last two labels. At order 2 that part is the first label; at order 3 it is 3x_j−x_i (take i=j−1, then j=1); at order 4 it is 6x_k−4x_j+x_i (take i=0, j=k−1, and then k=2). At order 5 it is 10x_l−10x_k+5x_j−x_i; take k=l−1 and i=j−1, then the first eligible l=3 and j=1 minimize independently since the gaps increase. Thus for the stated witnesses the four early minima are respectively 0,3,14,45. It suffices to test successive last labels against 2x+1, 3x−2, 4x−13 and 5x−44 at the orders present. The listed prefixes meet each threshold when enough labels exist; after the prefix, the highest-order bound dominates all lower ones. A direct exhaustive signed-difference replay checked 40,392 d+1-subsets at d=2..5 and K≤16. The proof is not contingent on that finite range.

## Archive transfers

- [Tournament staircase length](https://github.com/eliottcassidy2000/math/blob/98f8f343610795f6fe5de3d2393cfebdbd0898ee/05-knowledge/results/staircase_paradox_s339.out): same asymptotic geometric shape need not preserve the measured length; an optimal exponential base likewise does not determine the intercept or first exceptional size.
- [Whole-block Collatz routing](https://github.com/eliottcassidy2000/math/blob/98f8f343610795f6fe5de3d2393cfebdbd0898ee/05-knowledge/results/collatz_block_permutation_guards_20261007.md): a legal final state does not imply intermediate guards. Here an extremal top-row inequality is not enough: at d=4 with six labels, the intervening third-order guard excludes the locally tempting label 15 in the fifth position.
- [Boundary-linear torsion](https://github.com/eliottcassidy2000/math/blob/98f8f343610795f6fe5de3d2393cfebdbd0898ee/05-knowledge/results/planar_jc48_sep08_unit_torsion.md): a leading annihilation bound and the true order differ unless the lower read is checked. Analogue here: prove both the exact affine recurrence bound and witnesses satisfying every lower difference, not only the top recurrence.

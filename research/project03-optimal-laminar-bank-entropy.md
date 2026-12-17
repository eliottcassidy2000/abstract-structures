# Exact entropy constant for the optimal laminar repair bank

The [ternary optimal-bank classification](https://github.com/eliottcassidy2000/abstract-structures/blob/780fd506b1012c10dc36044844e630ff223ad8ff/research/project03-ternary-one-error-optimum-complete-bank-classification.md) gives a recurrence for A_m, the number of minimum pure panel separators on a complete binary tree of m leaves. The [odd-prime count](https://github.com/eliottcassidy2000/abstract-structures/blob/938f1ca09cc23d7c0051abb71800e5f17b3b960f/research/project03-quantitative-optimal-bank-count-odd-primes-from-five.md) uses the same factor cubed. The exact product and its large-depth correction are
```
A_m = 4^(m−1) ∏_(j=1)^d (1−2^(−j))^(m/2^j),   m=2^d,
Λ = 4 ∏_(j≥1) (1−2^(−j))^(1/2^j),
A_m = (Λ^m/4) exp(∑_(r≥1) [1/(r(2^(r+1)−1)m^r)]).
```
The last series converges, rather than being only asymptotic. In particular A_m = (Λ^m/4)(1+1/(3m)+8/(63m²)+O(m^(-3))).

To derive this, the linked recurrences give B_m/A_m=2−1/m and A_(2m)=(4−2/m)A_m². Unroll one level at a time to get the finite product. Subtract m log Λ−log 4 from log A_m. The remainder is the missing tail
```
−m ∑_(j>d) 2^(−j) log(1−2^(−j)).
```
Expand the negative logarithm, and sum the geometric series in j. All terms are nonnegative, so the interchange is justified. This gives the stated convergent expansion.

For fixed q≥5, put b=q+1 and P_b=(b)_6/8. The count of minimum-size banks attaining minimum height therefore equals
```
(P_b/1024) · [2^(3(b−1)) Λ³]^m · (1+1/m+O(m^(-2))).
```
For q=3 the corresponding count at large depth is
```
(15/4096) · [2^9 Λ³]^m · (1+1/(2m)+O(m^(-2))).
```
Here the tagged protector replaces A_m³ by A_m² B_m, contributing a factor 2−1/m. The physical geometry and readable cells determine the leading prefactors, while the entropy per panel of the pure recursive labels is the same across the two regimes. These are counts of finite projective read banks, not arithmetic rotation statistics.

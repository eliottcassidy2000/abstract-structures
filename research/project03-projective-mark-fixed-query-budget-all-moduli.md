# Fixed projective gate banks are additive, with no mixed gates at equality

The [adaptive gate law](https://github.com/eliottcassidy2000/abstract-structures/blob/3dcafdfba239b267ef7bb6602f0910120aa7eb04/research/project03-projective-marks-exact-adaptive-query-budget.md) treats one designated primitive ray, measured by primitive affine marks at divisors of M. The exact nonadaptive law is different. If M=∏p_i^{k_i} and n_i=(p_i+1)p_i^{k_i−1}, then the least number of fixed reads is
```
sum_i (n_i−1).
```
**Every optimum uses only single-prime-power gates.** In particular, at M=12 the exact budgets are 8 fixed versus 6 adaptive, even when composite gates are allowed.

## Proof by coordinate lines

A prime-power coordinate has n_i leaves, and any proper gate is a rooted cylinder with at most n_i/(p_i+1) leaves. A CRT gate is the product of these cylinders, or the whole coordinate in slots it omits. Along a line in coordinate i, obtained by fixing all other coordinates, every nonconstant read is a rooted cylinder in that one tree. B distinct laminar subsets give at most B+1 signatures: a point is determined for this readout by its smallest queried containing set, or by belonging to none. Therefore each i-line needs at least n_i−1 nonconstant reads if the full bank separates all states.

Average over the i-lines and then sum over i. A gate restricting exactly a set S of coordinates contributes
```
sum_(i in S) product_(j in S, j≠i) (fraction of coordinate j in its cylinder).
```
A single-coordinate gate contributes 1. A mixed gate with t=|S|≥2 contributes at most t/3^{t−1}<1, because each restricted fraction is at most 1/3. A constant contributes 0. The required total is at least sum_i(n_i−1), proving the bound and the strict penalty at equality. The construction queries all but one leaf independently in each prime-power tree.

The proof also gives a quantitative budget inequality: if the bank has C constant reads, P pure reads, and B_t gates restricting exactly t≥2 prime coordinates, then
```
P + sum_(t≥2) B_t·t/3^{t−1} ≥ sum_i(n_i−1).
```
Use the actual cylinder fractions for a stronger bound at mixed moduli. At modulus 12, a mixed read contributes at most 1/3+1/4=7/12, and only 5/12 if it reads a full mod-4 leaf. This loss is an exact fiber-counting obstruction, not an information-theoretic bit bound.

The charged object is the named line on which a read can change. In the [coherent time tensor](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/coherent-time-tensor-and-ranked-recursion.md), the analogous accounting is by named time and eligible speed-domain fiber, not by an optimized marginal. This statement recovers projective directions, not unit scale, a noisy code, or the recurrent palette of the specific Lean rotation.

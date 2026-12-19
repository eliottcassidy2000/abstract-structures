# Signed strips: exact integral gluing across the doubled circumference

Let Q_s(m,n) = Z[w]/(w^m−s,L_n(w)), with L_n=1+w+⋯+w^(n−1). This presents the signed biadjacency cokernel for circumference 2m and n−1 layers. See the [all-height derivation](https://github.com/eliottcassidy2000/abstract-structures/blob/a677c743ad02dcc7c7f6d49fdf1156def630bd71/abstract-concepts/signed-cycle-strip-even-height-smith-form.md) and the independent [negative calculation](https://github.com/eliottcassidy2000/math/blob/31f14928f197b0ad31cb40971a77494c7aefd470/research/riemann-koizumi-negative-cycle-all-height-smith-law.md).

The positive double cover admits a canonical exact sequence in the polynomial presentation:
```
0 → Q_+(2m,n) → Q_+(m,n) ⊕ Q_−(m,n) → Q_+(m,n)/2 → 0.
```
The first map takes the same polynomial to its two signed reductions. The second takes the difference of the two reductions modulo 2. Thus a pair of integral classes lifts uniquely if and only if its two mod-2 classes agree. In particular the integral index is 2^(d−1) for n/d odd and 2^d for n/d even, where d=gcd(m,n). These are compatibility checks, not a count of which matchings lift.

## Proof

Put R_0=Z[w]/(w^(2m)−1), R_±=Z[w]/(w^m∓1) and B=F_2[w]/(w^m−1). There is a short exact sequence 0→R_0→R_+⊕R_−→B→0: represent an element of R_0 as a+w^m b with a,b of degrees below m. The map gives (a+b,a−b), so its image comprises the same-parity coefficient pairs. Multiplying this short sequence by L_n and passing to cokernels gives right exactness at the displayed groups and a possible kernel at Q_+(2m,n) which is an image of the kernel of L_n on B. In particular the possible kernel is killed by 2.

If r=n/d is odd, gcd(2m,n)=d, so the positive double cover has torsion of order r, which has no nontrivial element killed by 2. If r is even, gcd(2m,n)=2d, since m/d is odd. The torsion of the double cover is cyclic of order r/2 with generator L_(2d). Its positive projection is 2L_d in the cyclic summand of order r of Q_+(m,n), an element of exact order r/2. Thus the map is still injective on the entire possible kernel. Finally the mod-2 cokernel is Q_+(m,n)/2, of dimension d−1 or d by the positive Smith form.

For h=12, n=8 the middle groups are Z ⊕ Z/4 and Z²; the double cover is Z³ ⊕ Z/2 and sits inside their sum with index four. At h=144, n=1440, it is 72 independent agreement checks, and the double-cover cyclic slot has order 10 versus order 20 on the positive seam.

The test is stronger than computing individual Smith forms: it describes which two signed classes come from a *single* integral class on the doubled graph. It is a finite graph statement, not a claim about gluing absolute shtukas.

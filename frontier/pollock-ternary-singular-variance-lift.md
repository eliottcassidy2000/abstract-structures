# Ternary Pollock variance gains a parity-dependent local tail

For p≥5, a a p-adic unit, let D_e(t) be the number of ordered representations of t modulo p^e by three copies of F(x)=x³+ax, divided by p^(2e), and let q=1/p. With t uniform, for e≥2,
```
Var D_e − Var D_1
  = 20·1[χ(−3a)=1] q^4 (1−q+V_(e−2)),
V_l = V∞(1−q^(4 floor(l/2))) + 1[l odd] q^(4 floor(l/2)) (1−q)q²,
V∞ = q²/(1+q).
```
Here D_1 is the actual first-digit density, whose smooth values have a [27-line trace description](https://github.com/eliottcassidy2000/math/commit/39859b1ae58dc1a4301ca227f4c9a21b7cf271b5). The new formula does not need the first-digit variance evaluated separately.

Proof: the uniform-target density is a martingale under reduction, and each smooth residue triple contributes fixed density over its first-digit residue. If 3c²=−a has roots, the critical triples have entries ±c. The four critical values ±F(c),±3F(c) are distinct modulo p, and have multiplicities b=1,3,3,1. Within each value all critical triples are permutations, so they contribute identically. If there is no root there is no refinement term. By independently applying the square-root changes in each variable, a critical triple becomes a nondegenerate ternary quadratic form on the translated variables in pZ_p. Conditionally on its critical first target digit, its normalized contribution is q·1[B] Z_(e−2), where B matches the second digit (probability q) and Z_l is the normalized ternary quadratic density at a uniform target of precision l. The factor q comes from p³ lifts after removing p² in three input variables, then dividing by p^(2e).

For any nondegenerate ternary quadratic form the unit target densities are 1±q, with equally frequent signs, by the finite-field quadratic count and smooth lifting. At divisibility exactly one the density is 1−q², the contribution of the p²−1 nonsingular zeros modulo p. At divisibility at least two one adds q Z_(l−2) to that same density by factoring p out of the inputs in the singular class. There is no determinant dependence in the variance. Thus V_0=0, V_1=(1−q)q² and V_l = (1−q)q²(1+q²) + q⁴ V_(l−2). The recurrence gives the displayed parity-dependent answer. Finally the critical residue variance is b² q³(1−q+V_(e−2)); multiply by q for its probability and sum the squared weights 1+9+9+1=20.

Direct convolution of full residue counts verified 78 cases, all nonzero a mod p=5,7,11,13 and powers through depth 4 with p^e≤750. This is local arithmetic, not a global three-summand or Pollock proof.

Archive links: [binary and mixed Pollock tangent lifts](./pollock-local-variance-all-prime-powers.md) turn squared critical multiplicity into a variance coefficient (6 there, 20 here); the [marked compensator trace–determinant](../abstract-concepts/marked-stabilizer-compensator-trace-determinant.md) suggests keeping the first-digit trace separate from the tangent mark; and the [27-line / E6 source](https://github.com/eliottcassidy2000/math/commit/39859b1ae58dc1a4301ca227f4c9a21b7cf271b5) explains why the first digit is genuinely geometric even though the further variance correction is a two-step quadratic recursion.

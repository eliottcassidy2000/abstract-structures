# Square-sum palettes: the actual periodic conflict graph factors at the good primes

For a fixed positive integer C, write M=bg with gcd(b,g)=1, all prime factors of b dividing 2C, and gcd(g,2C)=1. Put an edge (loops allowed) between residues a,d modulo M if there are distinct, arbitrarily large positive representatives x,y with x²+y²−2C=z² in integers. This graph is the direct product of:

* the actual periodic conflict graph modulo b; and
* the elementary graph modulo g in which a²+d²−2C is a square modulo g, with zero allowed.

In particular when gcd(M,2C)=1, **every modularly predicted conflict is an actual conflict in an eventually periodic bank**, including a modular loop. At C=23 only 2 and 23 are bad primes for this transfer; 3, 5, 7, 11 and 13 introduce no further global lifting obstruction. This does not decide unrestricted integer independence density, nor whether 13 can replace 11 in the [exact finite-palette stack](https://github.com/eliottcassidy2000/math/blob/032027b89df05fbaa7bea078a99ff4d42a8bb9dc/research/square_sum_center23_exact_all_moduli_palette_20261214.md).

## Transport and the missing determinant mark

Encode a solution by the trace-zero matrix
```
T(x,y,z) = [[y,x+z],[x-z,-y]],    T²=2C I.
```
For R=Z/p^k with p odd and p not dividing C, any such matrix is cyclic: its reduction modulo p cannot be scalar, because trace is zero and 2C is a unit. A cyclic basis gives the companion matrix for t²−2C. Hence any two such matrices are GL₂(R)-conjugate. The determinant of an invertible element of its centralizer R[t]/(t²−2C) is its norm, and the norm is onto R×: in the split case it is the product map, in the unramified quadratic case the field norm is onto at the first layer and multiplication by 1+p^j a corrects the next layer by the surjective residue trace. Correct the determinant of a GL₂ conjugator in the centralizer to obtain an SL₂ conjugator.

Take an actual solution in the prescribed b-classes. When b=1 a starting solution is (C,1,C−1). At the good modulus use the chosen square root for the target matrix. CRT combines its SL₂ conjugator with the identity modulo 2b. Reduction SL₂(Z)→SL₂(Z/(2bg)) is onto: elementary shears generate each prime-power group by elimination with a unit pivot, and CRT combines the elementary parameters. Thus a global conjugation preserves the bad classes and gives the prescribed good classes. Keeping identity modulo 2 preserves the parity that allows x=(T₁₂+T₂₁)/2, z=(T₁₂−T₂₁)/2 to be integral; the prescribed odd residues are unchanged by division by two.

## Positivity and distinctness are not forgotten

For any obtained integral matrix T=[[y,u],[v,−y]], further conjugations equal to the identity modulo L=2M preserve the x,y classes. First make the lower-left entry negative. If the conjugator has lower row (c,d), that entry is v d²+2ycd−u c². The form v+2yr−ur² takes negative values on an open interval, since y²+uv=2C>0 (if u=0 it is nonconstant linear). Choose a nonzero finite r there. Primitive rows with c≡0,d≡1 mod L can approximate r=c/d: choose c=±Lℓ for arbitrarily large primes ℓ not dividing L, choose d≈c/r in the class 1 mod L and avoid ℓ|d by shifting at most one further step. Complete this row to determinant one and add a multiple of the lower row to the top row to make the upper-right entry zero mod L; the upper-left entry is already one mod L. Now v<0. Conjugating by [[1,t],[0,1]] for negative t divisible by L gives y'=y+tv positive and growing, and x'=(u−2ty−t²v+v)/2 positive and growing quadratically. Hence x' and y' are eventually distinct and can both exceed any prescribed threshold.

The reverse implication is plain reduction. A bad-prime modular check cannot replace the actual bad part: for odd C, x=y=0 mod 2 passes the naive mod-two square check, yet no such pair lifts mod 4 (it would give z²≡2). For C=23, x=y=z=0 mod 23 passes the mod-23 check and cannot lift that triple mod 23².

## Atlas connection and next test

The [overlap transfer card](https://github.com/eliottcassidy2000/abstract-structures/blob/2651c4605bc281fb492afb91742b665254ae92aa/abstract-concepts/overlap-transfer-and-square-palette-deficit.md) keeps an actual endpoint/chord rather than just its count. Here the lost mark is the determinant of the change of basis: residue norm corrects it at the good primes, whereas the actual bad-coordinate orbit is kept. To turn the result into an optimality theorem for eventually periodic center-23 banks, first compare the actual 2- and 23-primary conflict graph with the finite square-test graph; do not assume the two coincide. For nonperiodic sets there is the further, genuine loss of simultaneous representative choice.

[Exact fully marked lift](https://github.com/eliottcassidy2000/math/blob/1298f1db3a7921ad56229da196d4abb95c0efafd/research/square_sum_periodic_integer_palettes_local_global_center23_20261214.md#addendum-the-exact-fully-marked-sign-test-at-every-odd-squarefree-center): for odd squarefree centers the cyclic determinant signs at ramified primes must have product +1, and this is sufficient by a prime-norm seed and integral matrix conjugation. Repair-prime sign changes preserve both port classes. Center 23 has exact periodic density 4183/5390; the test is not a density bound for arbitrary nonperiodic banks.

[Polynomial marked lift height](https://github.com/eliottcassidy2000/math/blob/ac75bdf6238cc0e4da396d6c297732b9562f8ca5/research/square_sum_marked_conflict_polynomial_lift_height_20261214.md): for each fixed odd squarefree center, a fully admissible mark at modulus N lifts to distinct positive roots of size O_(C,ε)(N^(6+ε)). This controls the growing-period onset, not the sharp number of conflicts at fixed period.

**Choose a positive cone before completing the modular lift.** First choose a primitive first column in a sign and ratio cone using a Jacobsthal interval. Complete it by Bézout; the right unipotent that corrects the second-column residue already makes the roots positive. The same shear provides the height and matching bounds, so no additional growth stage is needed. [Quartic bound with explicit logarithms](https://github.com/eliottcassidy2000/math/commit/57c99427c6365654ad65db83ca9dc8f6efd34022).

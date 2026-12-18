# One fixed imaginary field decides every local test on the cheap square-mark rail

The [local valuation sieve on exponents](https://github.com/eliottcassidy2000/math/blob/5b1004c9f94db6ad6e29358b9131241413700c2a/research/littlewood-collatz-cheap-gap-successor-2340-exponent-sieve.md) detects individual prime obstructions. The [182 all-modulus receipt and twelve-phase test](https://github.com/eliottcassidy2000/math/blob/d6e7cfac16d6f9314cd3a7c82250c9feb4f93eb2/research/collatz-182-all-local-pins-and-twelve-phase-unit-test.md) gives a fully marked local survivor. All the finite-modulus tests on this progression can in fact be expressed in one *constant* quadratic field, even though the real Pell field changes with the exponent.

For c≡2 mod 18, put C=2^c, D=(C+3)/7 and N=(47C+253)/63. Consider
```
X²−D Y²=N,    2^(c/2+3) | X,    9 | Y,    Y²≡1 mod 7.
```
Then the following are equivalent:
1. These conditions can be met simultaneously modulo every finite modulus.
2. Every prime inert in K=Q(√−47) occurs to even exponent in N.
3. N is the norm of an element of K, not necessarily integral.

## Why there are no leftover local pins

At 2 the pair D,N is 5,3 mod 8, so X=0 and Y²=−N/D lift while keeping the full dyadic pin. At 3 one has N≡1 mod 3 because C≡4 mod 27; take Y=0 and lift X. At 7, use Y=1 and D+N=8(C+5)/9≡1 mod 7 to lift X. Thus these three primes give no further exclusions on this progression.

For every other prime, 63N=329D+112. If p divides D then N≡(4/3)² mod p is a unit, so setting Y=0 gives a lift. If p divides neither D nor N the finite-field norm represents every nonzero target and the gradient is nonzero. If p divides N, then p does not divide 47 and D≡−16/47 modulo p. Its square class is therefore that of −47, independent of c. At a split prime the p-adic form is a product of two variables, and all valuations occur. At an inert prime it is the norm from the unramified quadratic extension of Q_p, so the valuations of nonzero norms are even and every unit is a norm. The latter statement follows at residue level by surjectivity of the finite-field norm, then by smooth lifting; an even valuation multiplies both variables by the corresponding half power. These observations prove equivalence of 1 and 2, using CRT and retaining the three marked conditions. The exceptional prime 47 does not divide N, and 7 (when it divides N) is split in K.

## An elementary rational norm certificate in the fixed field

The class group of discriminant −47 has five elements: the reduced positive primitive forms are (1,1,12), (2,±1,6) and (3,±1,4). This enumeration follows by a≤√(47/3)<4 and the reduced-form inequalities. Under 2, build an integral ideal I of norm N by choosing a prime above every split factor and taking the rational prime to half the exponent at every inert factor. Then I^5 is principal with generator β of norm N^5 (norms of elements are positive in this imaginary quadratic field). The element β/N² has norm N. Conversely a rational norm has even valuation at inert primes. This proves equivalence to 3 without a computation in the varying real quadratic ideal class groups.

Switching to the fixed field is only a **local** equivalence for the original problem. In particular c=146 satisfies all these conditions but nonetheless fails the positive *integral* norm equation in its real field by the [certified wrong-sign generators](https://github.com/eliottcassidy2000/math/blob/bf97969931c7abd0dc69551aebf06e3e9e23827e/research/riemann-collatz-146-four-wrong-norm-signs.md). For c=182 the [two real norm targets](./collatz-square-mark-182-two-targets-all-modulus.md) likewise survive locally. The fixed imaginary class group of order five cannot substitute for their principality or their marked unit orbits.

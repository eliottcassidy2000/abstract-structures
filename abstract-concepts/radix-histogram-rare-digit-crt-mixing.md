# Exact histogram mixing can be driven by a rare digit

Fix base b, a suffix of any length, and a k-digit variable block with an exact prescribed histogram. Choose a uniform permutation of that histogram, allowing leading zero. Let D be the set of digits actually present; assume |D|≥2. Put
```
r = min_(a in D) count(a),       d = gcd{a−a' : a,a' in D}.
```
For m coprime to b, put g=gcd(m,(b−1)d). The resulting integer is confined to one fixed coset modulo g. On that coset its probability at each residue modulo m is
```
g/m + O_b(exp(−c_b r/(1+log m))).
```
The implied constant is uniform in the histogram, k, and the frozen suffix. In particular relative errors tend to zero exponentially in √r for m≤exp(c'_b√r) with c'_b sufficiently small. For a singleton support the integer is deterministic.

This extends [the 0/1 positive-density swap law](https://github.com/eliottcassidy2000/math/blob/fbf4449433855ead2fcb53d17de1c1c1c9e1bd66/research/hardy-littlewood-fixed-digit-histograms-marked-crt.md), using the [exact histogram and wheel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/e1a3d1767ca2eb799149e38a2a4fb19175d5c3f4/abstract-concepts/narcissistic-digit-circles-and-trimmed-twin-window.md). The base-15 positive total in the older atlas is corrected in the linked 0/1 law: it is 202, not 203. The modulus g includes extra torsion from digit support, e.g. base 10 with digits {0,6} has a fixed residue mod 27 as well as the usual mod-9 constraint.

## Find disjoint swaps for a single Fourier mode

Take a character h modulo m. It is constant on the fiber iff m divides h(b−1)d: every difference of two permutations is a sum of adjacent swaps, and every difference of digits in the support can be swapped adjacently in some permutation. The fixed suffix only contributes a constant and a unit power of b to the variable block. Orthogonality of the constant characters gives the uniform law on the g-coset.

In any other mode take a most frequent digit a, present at ≥k/b sites. There is some other digit c with m not dividing h(b−1)(a−c). Write R=count(c), so r≤R≤k/2. Use the same multiplication-by-b escape argument as the 0/1 law: among O_b(1+log m) consecutive adjacent differences, one has phase distance at least 1/[2(b+1)] from an integer. From disjoint blocks of positions keep J≫_b k/(1+log m) such pairs, while leaving at least half the positions unpaired. If that quotient is bounded, the final claim follows by enlarging its constant. Averaging over the independent commute of the pair swaps multiplies the absolute character bound by at most ρ_b<1 for every pair carrying exactly the symbols a and c.

## Rare-digit matching and the coefficient estimate

Reveal just the uniformly chosen R positions of symbol c, including no information about other symbols. Let K be the number of selected pairs with exactly one such position. The K partner sites are distinct in the remaining k−R positions, where the copies of a are uniformly placed, with relative abundance at least 1/b. If X of the partners carry a, the hypergeometric average of ρ_b^X is at most λ_b^K for a constant λ_b<1. Indeed, it is the normalized K-th elementary symmetric sum of a population of 1's and ρ_b's, at most the K-th power of their mean by the arithmetic-mean bound for elementary symmetric sums.

The exact average over the c-positions becomes
```
E[λ_b^K] = [z^R](1+2λ_b z+z²)^J(1+z)^(k−2J) / binom(k,R).
```
Set t=R/(k−R). The ratio of polynomial values at t to (1+t)^k is
```
(1−2(1−λ_b)(R/k)(1−R/k))^J ≤ exp(−c_b JR/k).
```
There is no polynomial prefactor. To see this, normalize both generating polynomials at t so their coefficients, multiplied by t^j, give probability distributions. The denominator's atom at R is a binomial probability ≫1/√(R+1) by Stirling. The numerator is an independent sum with a binomial part of size k−2J≥k/2 and success probability R/k, plus J variables taking values in {0,1,2}. Its maximum atom is O(1/√(R+1)): convolution cannot increase the maximum, and the binomial part already has that bound. The two normalizations therefore cost only an absolute constant. This proves the exponential contraction in R and hence in r. Fourier inversion gives the stated absolute and relative bounds.

The loss depends on the abundance of the symbol actually distinguishing the Fourier mode, not just on the length of a very sparse digit block. No prime-weighted version, assertion about the full middle-radix range, or Hardy–Littlewood triangle-deficit estimate is claimed. Moduli sharing factors with b require freezing enough suffix digits to account for those factors separately.

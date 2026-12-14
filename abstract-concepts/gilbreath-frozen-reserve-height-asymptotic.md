# Ordered partitions give a factorial frozen height budget

Start with the [exact online reserve](https://github.com/eliottcassidy2000/math/commit/96c290a407ab19979fc8821c734f1e8e3082c97c). For t arbitrary appends and one original raw entry, the least height is 1+M(U_t−1), where the exponential generating function of U_t is e^z/(2−e^z). Write a=log 2. Then for any fixed R with a<R<|a+2πi|,
```
U_t = t! / a^(t+1) + O_R(t! R^(-t)).
```
Indeed the generating function has simple poles exactly at a+2πij, j integer, and residue −1 at a. Subtract 1/(a−z); the remainder is analytic on the full disk of radius R. Cauchy's coefficient estimate gives the error. Thus the dominant scale is factorial with an explicit exponential correction, not just a lower bound from strict descent of one row.

Consequently the longest universally reservable horizon H(A) for one frozen initial height A and fixed modulus M is
```
H(A) = log A / W(log A/(e log 2)) + O(1)
```
as A tends to infinity, where W is the positive inverse of x↦xe^x. In particular it is asymptotic to log A/log log A, not a logarithm without the extra denominator. To prove it, take logarithms of the coefficient estimate and apply Stirling: log(1+M(U_t−1)) = t log(t/(e a))+O(log t), with M fixed. The derivative of the leading function is log(t/a), so the O(log t) uncertainty moves its inverse by only O(1) near a large threshold. The inequality between successive integer horizons adds at most the same order. This is the exact online comparison model's resource scale; it does not impose a reserve requirement on a particular prescribed prime continuation.

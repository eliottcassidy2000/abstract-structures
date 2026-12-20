# The random after-span wheel has a heterogeneous erasure window

The [one-hit Poisson window](https://github.com/eliottcassidy2000/abstract-structures/blob/521643edca148f9982b6b614b91175a29c9e8e0a/abstract-concepts/gilbreath-adjacency-last-hit-point-process.md) has a robust version. Unlike [head saturation](https://github.com/eliottcassidy2000/abstract-structures/blob/a1af72a03d22fe26112e0510943c6a64aecdcd6d/abstract-concepts/gilbreath-guard-saturation-cap-eight-nine-and-nonmonotone-extension.md), this asks where a **random** tail finishes, not where optimal choices first exist. [Erdős–Rényi’s repeated coupon collector](https://static.renyi.hu/renyi_cikkek/1961_on_a_classical_problem_of_probability_theory.pdf) is the homogeneous, constant-draw special case of the limiting mechanism.

Fix a marked-safe early phase with j named holes still needing hits. Hole i needs r_i further guards, with 1≤r_i≤R and R fixed; let n_s be the number with deficit s. For each independent uniform marked-safe draw at p beyond the span, the chance of hitting any one specified hole is b_p=1/(p−k), and that draw hits at most one. Write t=Σ b_p and
```
λ_s = n_s exp(−t) Σ_{a=0}^{s−1} t^a/a!.
```
For t≥1, in any window where all λ_s have finite limits, the numbers of unfinished holes in the separate deficit classes converge jointly to independent Poissons of those means as j grows. In particular, if every hole requires r, completion has limit exp(−exp(−c)/(r−1)!) at t=log j+(r−1)log log j+c.

**Rare high-debt classes can affect the same clock.** At the r-clock above, suppose n_s(log j)^(s−r)/j tends to α_s for every s. Then the total completion probability tends to
```
exp(−exp(−c) Σ_s α_s/(s−1)!).
```
For instance almost all holes may need one hit, but j/log j holes needing two hits add a second full unit to the limiting rate at t=log j+c. A mere o(j) count of high-debt holes cannot be discarded; the named guard cap alone also does not locate the window.

## Factorial-moment proof

For l distinct named holes let Y_i be their counts. Their joint PGF is ∏_p(1−l b_p + b_pΣ_i z_i). Fix nonnegative a_i<R, and put m=Σ a_i. For j large relative to l its coefficient is exactly
```
(∏_p(1−l b_p)) ⋅ [m! / (∏_i a_i!)] ⋅ e_m( b_p/(1−l b_p) : p ),
```
where e_m is the elementary symmetric polynomial. The denominators p−k are distinct integers at least j, so Σ b_p²=O(1/j). The zero-hit product is exp(−lt)(1+O_l(1/j)). Write c_p=b_p/(1−l b_p), C=Σ c_p=t+O_l(1/j). Sampling m times from probabilities c_p/C, the chance of any repeated prime is bounded by binom(m,2) Σ(c_p/C)²=O_(l,R)(1/j) for t≥1. Thus m!e_m(c)=t^m(1+O_(l,R)(1/j)), including m=0. Therefore the specified joint counts are independent Poisson(t) probabilities times a uniform relative 1+O_(l,R)(1/j); they are not assumed independent.

Summing the finitely many small counts and then enumerating distinct named holes gives the mixed factorial moment for class orders l_s as
```
(1+O_(l,R)(1/j)) ∏_s (n_s)_(l_s) [exp(−t) Σ_{a<s} t^a/a!]^(l_s).
```
If t→∞ this has exactly the stated limit, including classes with bounded n_s (their means go to zero). Bounded total means force t→∞ since Σ n_s=j and every lower-tail probability is at least exp(−t). Joint factorial moments give the independent Poisson limit. Rounding a clock target to available primes does not change the limit, since a single step is at most 1/j. Substitution gives the heterogeneous window. This concerns finite CRT phase choices only; it does not model primality or prove Gilbreath.

# Optimal infinite all-seam Pascal trains

At a fixed dyadic width b, start with prescribed first letters 1,5 and the alternating/full masks. Use positive even filler C and scale K, C≡K≠0 mod 3, and the common first mark. Every seam must have a local first threshold exceedance at depth b, and the *entire* prefix-sum set must omit a residue at every prime. The next marked gap E must satisfy E>2D where D is the preceding mark; this is the [finite all-seam problem](https://github.com/eliottcassidy2000/math/blob/a1b75f68b70a854c4fc6d66fb670341f91f842a0/research/gilbreath-width8-all-seams-nongreedy-optimal-tapes.md). The [independent infinite-train result](https://github.com/eliottcassidy2000/math/blob/029e9ea29cfc94f434374a1469ed9c2e33640e09/research/gilbreath-infinite-mixed-pascal-train-sharp-doubling-rate.md) uses full inclusion-exclusion and gives a subexponential extension window from a particular seed. Truncating at polynomial divisor level makes the window polynomial, and gives a uniform estimate on the **optimal** finite frontier, even with the ratio C/K free.

**Result.** Assume a two-block admissible seed exists for this width; the fixed-ratio wheel scaling supplies one. Let H_j be the minimum last mark among all j-block all-seam tapes, allowing C,K to vary with j. There are constants A,B depending on b such that
```
λ = lim H_j/2^j  exists,  0 < λ < ∞,
0 ≤ 2^j λ − H_j ≤ B(j+1)^A .
```
One coherent infinite tape attains λ. In fact every infinite tape attaining λ has j-th mark within B(j+1)^A of the optimal finite cap H_j. The theorem does not claim that any given finite-horizon minimizer is a prefix of that infinite optimizer.

## A polynomial extension window

Take an arbitrary admissible j-block prefix at fixed C,K with rad(K)|C. Append a **full** block: its mark E must be C+2K mod 3K. For each prime p≤b(j+1)+1 choose a missing residue r_p in the prefix, and write x for its last address. Since x≠r_p, the restrictions x+iE≠r_p for i=1,…,b forbid at most b residues of E and never forbid E=0. Impose E=0 mod p for the finitely many primes p≤2b. This is consistent with E≡C+2K mod 3K: if p|K it divides C, and the case p=3 follows from C≡K. It leaves one fixed progression E=e+Mu, independent of the prefix and j. Its modulus has no prime factors outside those already handled or dividing 3K; for divisors of 3K above 2b, E=0 mod p is automatic.

For the remaining primes p≤z=b(j+1)+2 the sieve on u excludes f_p≤b residues. Its local density g(p)=f_p/p satisfies the dimension-b product bound: for p>2b, (1−f_p/p)^−1 ≤ (1−1/p)^−b exp(O_b(p^−2)), and the Mertens prime product then gives the bound uniformly over each interval of primes. In an arbitrary interval of X integer u's, the number satisfying the excluded classes at all p|d is Xg(d)+O(b^ω(d)) by CRT. Use the lower [Rosser–Iwaniec sieve, Theorem 2.2 and (2.4)](https://kurlberg.github.io/eprints/2dscar.pdf#page=8) with divisor level Q=z^s, where s is fixed sufficiently large in terms of b. Its main term is at least half of X∏(1−g(p)), which is ≫_b X/(log z)^b. The summed errors are O_b(Q(1+log Q)^(b−1)): for squarefree d, b^ω(d)=τ_b(d), and summing the ordered b-factor product count gives this bound. Taking X a sufficiently large constant times z^(s+1) makes the lower bound positive, uniformly in the initial point of the interval. Start just above E=2D. Thus an admissible full block exists with
```
0 < E−2D ≤ B_(b,C,K)(j+1)^A.
```
Larger primes are automatically unfilled by cardinality. Every fixed prefix with rad(K)|C admits such a continuation at every future step. Nested omitted sets for each fixed prime ensure the resulting infinite union is admissible.

## Why the free-ratio frontier converges to a realized optimum

First choose one admissible seed with rad(K)|C, for instance a fixed-ratio scaled AF seed. Iterating the extension bound from it gives an infinite witness with mark ≤L·2^j for some finite L, since ∑ (j+1)^A/2^j converges. Therefore H_j/2^j is uniformly bounded, and it increases since every preceding cap is at least H_(j−1) and each seam strictly more than doubles. This proves the existence and positivity of λ.

For any minimizing finite tape, its second mark must be ≤4L, by strict doubling to the last mark. Only finitely many pairs C,K are possible. If p|K and p∤C for one such pair, *all* physical gaps are congruent to the same nonzero C mod p, so the first p addresses fill the p-wheel. Thus at large j each minimizing pair satisfies rad(K)|C, and the finite bank of possible pairs makes the extension constant uniform. Starting from the minimum at j and applying the bound indefinitely gives a limiting normalized cap at most H_j/2^j + O_b((j+1)^A 2^−j). Every candidate limit is at least λ. This proves the displayed quantitative frontier.

Finally, take a diagonal subsequence of finite minimizers: the scaled cap bound puts finitely many marks at each fixed position, with finitely many initial parameter pairs. This yields one infinite all-seam tape with j-th mark ≤λ2^j for every j. Every finite prefix on that tape is admissible, hence the infinite tape is too (for each prime the nonempty omitted sets decrease in a finite set). Its marks are also ≥H_j, so its normalized limit is exactly λ.

These are synthetic admissible gap tapes. The sieve locates a block length parameter, not a consecutive-prime realization or a proof of Gilbreath.

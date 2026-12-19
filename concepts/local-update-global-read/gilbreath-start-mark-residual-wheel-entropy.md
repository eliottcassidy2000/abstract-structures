# The entropy of naming a start in the unequal-arm Gilbreath wheel

**Scope:** uniform CRT residues up through the template length, not a prime-tuple or consecutive-prime asymptotic. Start from the [unmarked equal-arm entropy law](https://github.com/eliottcassidy2000/math/blob/5cda1de64144119033b9d5681fff1e740ca30102/research/erdos-gilbreath-two-arc-wheel-residual-entropy-constants.md) and the [exact unequal-arm start count](https://github.com/eliottcassidy2000/abstract-structures/blob/6f8883dfd6899ceddc920a678a6e29be5667de4c/concepts/local-update-global-read/filtration-one-bin-two-seam-saturation.md).

Let the template have m≤n prime positions in its two arms, N=m+n, and n/N→β in [1/2,1); write α=1−β. Fix a nonzero signed pulse e independent of N. Compare the same two local experiments at each odd prime n<p≤N: (i) choose a uniform ordinary half-gap and ask whether a start exists, (ii) choose the ordinary half-gap and the start uniformly and independently and ask whether the pair passes. The product in each model is its **residual** survival fraction after removing all primes up to n, not the full density.

For N large, p∤e. The respective exact local fractions are
```
(2p−N)/p,
[(p−m)(p−n)+p−2]/p².
```
The first counts permissible gap classes (including zero). The product of complementary lengths in the second counts unit-gap choices with their allowed starts, and the additional p−2 counts starts for the unique zero-gap class. These may be multiplied by CRT in their respective experiments.

The negative log residuals are (C+o(1))N/log N, where
```
C_gap(β)  = −β log β + (2β−1) log(2β−1)/2,
C_pair(β) = −3β log β − α log α + (β−α) log(β−α).
```
As usual 0 log 0=0. Indeed, for x=p/N bounded away from β the negative log factors tend to log[x/(2x−1)] and log[x²/((x−α)(x−β))]. Integrate these over [β,1] by the prime number theorem. To justify the endpoint, the negative log of either exact factor is bounded above by 2 log[N/(p−n)] since 2p−N≥p−n and both factors in the pair numerator are ≥p−n. Within sqrt(N) of n this gives O(sqrt(N) log N) in total. On dyadic strips of lengths h from sqrt(N) up to εN, [Montgomery–Vaughan's Brun–Titchmarsh bound](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf) gives O(h/log N) primes; summing the log bound gives O(ε(1+|log ε|)N/log N). Then send ε to zero. Direct integration gives the two constants.

For equal arms m=n=L, the constants on the L/log L scale are **log 2** if the start may be chosen and **4 log 2** if the start is counted. Thus the difference is 3 log 2 on that scale, even though both formulas use the same wheel primes. This is a comparison of two sampling spaces, not an assertion about the count of actual prime blocks.

## Archive links
- [Odd self-converse Burnside bisection](https://github.com/eliottcassidy2000/math/blob/5d36bb93b381c0b81e05c136bac2c78580556015/05-knowledge/hypotheses/HYP-2074-sc-odd-bisection-closed-form.md): one fixed vertex adds a factor depending on the other cycles; here the one zero-gap residue likewise demands its own weighted term instead of pretending every gap has the same number of starts.
- [Colored four-sheet component cap](https://github.com/eliottcassidy2000/math/blob/4da4b76d21ad650ca592df179b505b08dbb80539/01-canon/theorems/THM-4452-lrc14-clock-four-one-v2-strict-component-width-caps.md): the width of a named component and the total projected failure mass are different quantities. Here we explicitly compare existential survival with the measure of surviving pairs.
- [Rooted one-arc join probe](https://github.com/eliottcassidy2000/math/blob/d4e8aafae4f6cd3323b3b593a21497cda7e36147/05-knowledge/results/session193_triangulated_proof_20261105/one_arc_joins/probe_h127.py): the script retains the particular root and endpoint path counts, not just the total Hamilton count, before testing the downstream join.

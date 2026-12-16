# Sharp rejoin time for a mixed-mask Gilbreath fork in an exponential band

**Result.** In the frozen width-eight 770-prefix model, take a target limit λ above the mixed minimum and fix 0<β<1. For every sufficiently late fork index s there are two admissible trains with the same prefix through s−1, one full and one alternating at s, and identical alternating masks thereafter. They share one permanent omitted residue at every prime across their combined addresses. They have marks λ2^i+O(2^(βi)), with uniform constants independent of s. The first equal end-of-block seam after the fork occurs at t=s/β+O(1). No pair with different masks in that same band can rejoin earlier than s/β−O(1). The statement concerns end seams, not whether intermediate addresses coincide.

This complements the [polynomial-band obstruction](https://github.com/eliottcassidy2000/math/blob/273b59fd49ba1d1348d9319c8dc739c603c5cd75/research/gilbreath-shared-origin-mask-forks-exponential-recombination-barrier.md) and the [fixed-mask diamonds](https://github.com/eliottcassidy2000/math/blob/7fae4d2c17d452a83af037dd5496ab5e7b52e87a/research/ramanujan-gilbreath-shared-origin-recombining-diamonds.md). The new point is that the time bound is attainable with *different* masks and *one* simultaneous bank on all primes, once the band has exponential width.

## Lower bound

Write w_i=2 in a full block and 1 in an alternating block. Its advance divided by 4 is w_i E_i +(2−w_i)C, where C=10. For two different mask words through t, the weighted difference in powers of two from s through t is a nonzero multiple of 2^s. At an equal end seam it must be canceled by the deviations of the marks and the linear-in-t filler contribution. Their combined absolute size is O(2^(βt)) by the geometric sum. Thus λ2^s ≤ O(2^(βt)), giving the claimed lower bound.

## Constructing the pair and keeping every wheel

At block i use the band
```
I_i = [λ2^i − (1+ε)2^(βi), λ2^i − (1−ε)2^(βi)].
```
Take ε>0 so small that its bottom is greater than twice the top of I_(i−1), which is equivalent to (1+ε)<2^(1−β)(1−ε). This preserves each exact local first hit by the [known strict seam comparison](https://github.com/eliottcassidy2000/math/blob/f557c8a9bfde041738579fe338cd015d64aa7333/research/littlewood-gilbreath-frozen-pair-first-hit-every-seam.md). Entry is possible from an arbitrarily late prefix at the mixed minimum because its last mark is at most L_* 2^i with L_*<λ.

Use a permanent bank through z_i=16i+1, counting both paths (the original prefix is included in the block index). At initialization choose holes by admissibility. At later levels a new prime exceeds the count of all old addresses, so choose a hole in the old union. Above z_i there are still too few addresses to fill a wheel. For each p≥17 in the bank, either one mark determines both new blocks or one is its fixed translate. Each block forbids at most eight values of the free mark modulo p, by its two affine address lists. Hence at most sixteen are excluded even when both blocks must use one scalar. Coefficients are invertible here: every nonzero mark coefficient is at most eight, and a constant starting address was already visited. The [uniform sieve interval bound](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/) therefore gives a choice in any subinterval of length at least a fixed power of i. Indeed CRT error is at most 16^ω(d) per squarefree modulus d and there are fewer than p forbidden residues at each p; use the fundamental lemma and sum the divisor bound through a polynomial sieve level.

At p=2,5 all addresses continue stationary. At p=3,7,11,13, arrange that each initial seam x and x−C avoid the protected hole before the fork: take at least one common alternating warm-up block. This uses the single-path sieve against the existing holes (for p≥7 all-stationary Y=0 fails only at hole x−C, then at most five choices of Y are forbidden); at 3 the inherited two residues from the frozen prefix are never enlarged. After an alternating block its last two addresses are x−C,x. Now park all subsequent seams at these primes by requiring E≡0 on a full block and E+C≡0 on an alternating block. These are consistent with E≡C mod 40 and impose only a fixed CRT modulus.

At s choose two marks in I_s under these rules, one per mask. Their normalized seam separation, with the full branch higher, is the integer
```
D = 2E_full − E_alt − C = λ2^s+O(2^(βs)).
```
It is divisible by 40 and by every parked prime. At steps s+1 through t−1 choose one common alternating mark per step. Thus the end seams stay 4D apart. At t put alternating mark M on the lower branch and M−D on the higher branch. Both are legal CRT values when M is, their endpoints are now equal, and each remains in I_t provided M is chosen in the top permissible part of that interval. Take t=ceil(s/β)+k with fixed k large enough that D is at most ε2^(βt) for all large s, so this part is still exponentially wide. Sift M against both blocks at once. After t take a common alternating train forever, always retaining the bank, and respecting both preceding marks automatically by the strict band inequalities.

Only two paths are used, so the cumulative address count bound stays linear despite the late merger. The proof does not produce consecutive primes or settle Gilbreath.

## Three old mechanisms

- [Lyndon-word Terras census](https://github.com/eliottcassidy2000/math/blob/55d416a1773d22459cc9015863bea53ce446aea5/04-computation/experiments/golden_20261007_audits/B/b3_lyndon.py): cyclic rotation is a valid quotient in a cycle census, but not for an anchored seam. The divisibility by 2^s in the lower bound uses the actual fork index and would be lost if we canonically rotated the mask word.
- [Stirling probe and odd-cycle alias](https://github.com/eliottcassidy2000/math/blob/55d416a1773d22459cc9015863bea53ce446aea5/05-knowledge/results/tournament_homogeneous_probe_stirling_odd_cycle_alias_20261210.md): distinct internal records can have the same homogeneous terminal observable. Here an explicit integer carry makes end seams equal while the fork masks remain different; the separate hole bank ensures that this is not just an alias modulo one prime.
- [Koch snowflake scale count](https://github.com/eliottcassidy2000/math/blob/55d416a1773d22459cc9015863bea53ce446aea5/04-computation/dynamics_chaos_23.py#L1-L25): keep radix and scale contraction separate. In this train, radix two prices the mask discrepancy, while the error fraction contracts at 2^(β−1); putting these two rates into the same balance gives the slope 1/β, not 1/(1−β).

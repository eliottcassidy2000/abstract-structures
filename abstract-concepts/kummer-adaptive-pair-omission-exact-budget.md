# Weighted rivals give sharp adaptive Kummer budgets even when a read sees several rivals

The [exclusive-companion adaptive theorem](https://github.com/eliottcassidy2000/math/blob/d8f25366f8b55cb8716f8d64ac5322e7470b99a6/research/gilbreath-kummer-adaptive-exclusive-companion-fault-budget.md) uses disjoint rival classes. The [pair-omission menu](https://github.com/eliottcassidy2000/abstract-structures/blob/8ff0134794798ae93d3e22ad4aee52fc37ca299b/abstract-concepts/kummer-complement-menu-exact-fault-budget.md) needs overlapping rivals. A weighted prefix argument handles both.

**Result.** For the complete pair-omission menu on n≥3 companions, put k=ceil(n/2). To recover the marked parity, the exact number of adaptive fresh reports with t wrong replies and f flagged erasures is
```
k(t+1)+t+f.
```
The same formula holds for the full marked exponent if n≥4. For n=3 and full recovery, substitute k=3. For five companions, one lie costs seven fresh reads rather than nine fixed reads. This is a wheel-phase result, not an estimate on primes in a run.

## A weighted adversary lemma

Consider arbitrary deterministic reads with known response maps; their alphabets need not be binary. Fix a baseline input x_0 and rivals x_j with target values different from x_0's. Give rival j a nonnegative weight w_j, of total W. Suppose every allowed read differs from its baseline response on rivals of total weight at most one. Then any adaptive algorithm with a worst-case exact guarantee needs at least
```
ceil(W(t+1)) + t + f
```
fresh reads.

Erase the first f attempts. Give baseline answers for l=ceil(W(t+1))−1 nonerased attempts. At every prefix of length at most l, the weighted count of differences from the rivals is at most the prefix length, strictly below W(t+1). Thus some positive-weight rival has disagreed at most t times, and the algorithm cannot yet stop. At length l fix one such rival, and henceforth answer as that *same* input on whichever reads the algorithm chooses. The rival can explain the initial transcript with at most t lies, and the baseline can explain any t further answers with at most t lies. They have distinct targets, so at least t+1 further attempts are necessary. Every prefix used is consistent with a promised scenario. This is a lower bound on exact worst-case algorithms; it is not a claim about randomized algorithms allowed nonzero failure probability.

## Pair-omission application

If n is even, use the n one-companion rivals and give each weight 1/2. Every row differs from baseline on at most two. If n is odd, include the all-companions rival with the same weight. The relevant replies on a pair and the extra rival are u,v,u+v. Thus each read still sees at most two; the total weight in both cases is k. For n=3 and a full-modulus target, instead take the three odd-tag rivals whose marked differences are L/p_i. Each order type contains exactly one p_i and can therefore distinguish at most one of these rivals. Give them weight one, so W=3.

For the upper bound use the clean bank of k character values in the fixed-menu note, drawing arbitrarily many fresh physical primes for each normalized value. With R lies still available, certify the current value when it occurs R+1 times among unerased replies. If that stage saw u other responses they were exactly u lies, so subtract u from the remaining budget. If u_i lies are spent on track i, its cost is t−sum_{j<i}u_j+1+u_i. Summing gives at most k(t+1)+t, and erasures add only f overall. The clean bank decodes the target from the certified values. The same argument applies to the even-size omission menus in the fixed note whenever the packing lower bound there is attained with total rival weight equal to the integer clean cover size k and the corresponding noiseless target is feasible.

## Archive bridges

- [Triangle tiling curvature pivot](https://github.com/eliottcassidy2000/math/blob/e1555a7a060ec8e239badb81b3887109df85417b/05-knowledge/results/forbidden_geometry_s116.out): a local weighted deficit changes at an exact cutoff; here a prefix shorter than the weighted threshold leaves a rival alive.
- [Bass cut/cycle split](https://github.com/eliottcassidy2000/math/blob/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b/05-knowledge/results/bass_cut_cycle_ramanujan_klein.out): the replay keeps two factors with different observables. Here the pair parity constraint and the odd tag obstruction likewise call for separate witness families.
- [Natural Paley order insertion test](https://github.com/eliottcassidy2000/math/blob/309af1b454e9cb2814a33fdecd14cace29f54901/01-canon/theorems/THM-4666-class-numbers-are-ranking-excesses-of-kronecker-tournaments-and-local-optimality-of-the-natural-paley-order-excludes-a-real-zero.md): the extreme partial sum matters, not merely the final score. Here the adversary chooses the surviving witness at a particular prefix rather than reading only the final coverage.

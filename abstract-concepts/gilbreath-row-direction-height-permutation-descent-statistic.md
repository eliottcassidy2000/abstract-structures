# Gilbreath row directions are permutation descent words for the exact height cost

[Endpoint-coordinate inversion](https://github.com/eliottcassidy2000/abstract-structures/blob/0fbfa82b7f8df9249bb465e55f3c0341256fbf39/abstract-concepts/gilbreath-endpoint-mask-integral-cones.md) and the [sharp same-direction simplex height](https://github.com/eliottcassidy2000/math/blob/626101806c8f0bc32dadbd04f1325c2ba12982ff/research/hadamard_gilbreath_left_run_simplex_height_20261214.md) give the positive layer data. The new map counts the directed cumulative sums as injective words, exposing the exact worst direction patterns.

**Setup.** Start with w positive integer gaps. Prescribe k<w strict spatially constant comparison layers s_1,…,s_k, each R or L in order from the input, and optionally require ties throughout the remaining comparison layers. Write B(u) for the number of permutations of |u|+1 labels with descent word u: R denotes a descent, L an ascent. In particular B(empty)=1.

The least sum of the gaps and the least possible largest gap are respectively

    S(w,s)=Σ_{t=1}^{k+1} binom(w,t) B(s_1…s_{t−1}),
    H(w,s)=1+Σ_{t=1}^{k} binom(w−1,t) B(s_2…s_t).

Both minima are attained on the same componentwise least gap vector. This vector remains valid with subsequent ties because its depth-k row is all ones; for the minimum total span it is unique.

**Proof.** The componentwise least row at depth k is all ones. In reverse, reconstruct a parent from its child row b as
- R: a_j=1+Σ_{i<j} b_i;
- L: a_j=1+Σ_{i≥j} b_i.

These are monotone in all child heights and minimal at the endpoint value 1, so induction proves the least-vector assertion. A strict increase at any free endpoint or bottom entry increases the total span: each child entry feeds at least one parent.

Read j as the rank from 0 of a chosen label among the currently unused labels. Delete that label. A subsequent chosen label of new rank i is smaller than the old one exactly when i<j, and larger exactly when i≥j. Thus a_j counts injective words of lengths 1 through k+1 from w labels, beginning at rank j, obeying the prescribed comparison prefix for their lengths. The 1 is the word that stops immediately. Summing over j gives S by choosing the t labels and standardizing. To obtain H, take the endpoint maximizing a (largest first label for R, smallest for L), so the first inequality is automatic. There is one word of length 1 and the remaining labels have the tail sign word, giving H. The k=0 case is S=w and H=1.

**Shortest and tallest masks.** Every B(u)≥1; a constant word attains 1 throughout, yielding S=Σ_{t=1}^{k+1} binom(w,t) and H=Σ_{t=0}^k binom(w−1,t). By the Niven–de Bruijn theorem ([Ehrenborg–Mahajan, Thm. 1.2 and the run-splitting argument of Lemma 3.9 / Thm. 3.10](https://www.ms.uky.edu/~jrge/Papers/Maximizing.pdf#page=1)), alternating words maximize B at each length. Thus alternating layers maximize the minimum span for fixed w,k. To maximize the minimum *height cap*, only s_2,…,s_k must alternate; the first winner is immaterial. The extremal values substitute the Euler zigzag numbers for B. In the fully strict five-gap example RLRL gives (1,10,18,23,24), span 76 and peak 24, versus span 31 and peak 16 for RRRR. Direct independent enumeration of permutations and reconstruction agreed for all 502 width/word pairs through w=8.

For an integer prime half-gap cone these are lower bounds on its input budget. They do not show any integer extremizer is realized by actual primes, give the frequency of a selection, or protect the prime-3 wall.

## Three independent archive checks

- [Runner topology exceptions](https://github.com/eliottcassidy2000/math/blob/6dbe8adf07d56eb447159b44fba5edb78b9be5a4/07-reflections/lrc14-residual-topology-exception-teeth-codex-s207.md) split with a named owner or first primitive denominator. Here replacing a marked direction word by just its depth similarly collapses incompatible budgets (76 and 31 in the example).
- [Zeta-zero exact-weight endpoint extinction](https://github.com/eliottcassidy2000/math/blob/5f43ba31099cd9eba1145d010eb931ff4f3ce483/01-canon/theorems/THM-4337-zeta-zero-exact-weight-twelve-endpoint-wall-extinction.md) changes its genus allocation from 3+3 to 6 while retaining the total. In the integer budget, span and endpoint peak are different observers; flipping the initial orientation alone preserves H, but can change S.
- [An anchored mod-four tournament probe](https://github.com/eliottcassidy2000/math/blob/97632252db49c2d3dce55cb9393a1cb0725c263b/01-canon/theorems/THM-4864-one-child-mod4-separation-of-quotient-converses-singleton-and-transitive-children.md) retains a specified child endpoint; a coarse query can miss it. This permutation dictionary likewise needs the actual rank after removing the chosen endpoint, not just the label's original rank. No tournament isomorphism between the models is asserted.

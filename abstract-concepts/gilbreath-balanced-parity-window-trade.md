# Exact entropy scale for the Gilbreath parity screen

Extend [Gauss's necessary central zero-run screen](https://github.com/eliottcassidy2000/math/commit/14de62ad8ccb54f6cdff5ebd698cce245ba403a8). For any binary wall tape b_0,...,b_n define B=Σ binom(n,s)b_s. If the tape is not zero, let k=max_{s:b_s=1} min(s,n−s), the deepest occupied coordinate from an end. Then

    binom(n,k) ≤ B ≤ 2(k+1) binom(n,k).

A lower endpoint site at depth k exists by definition, and all other occupied sites lie in the two fringe intervals of thickness k+1, where each binomial coefficient is at most the endpoint coefficient. The same upper bound allows the fringes to overlap.

Consequently, if k/n tends to α in [0,1/2], then (log_2 B)/n tends to H_2(α), by Stirling with an O(log(n+1)) error in log binom. This is an exact exponential rate even for highly correlated or sparse wall words. It includes both directions: a subexponential ceiling is equivalent to sublinear fringe thickness, while a polynomial ceiling is equivalent to bounded fringe thickness along any family (with n growing and nonzero walls). For the polynomial converse, if k is unbounded along a subsequence then for each fixed m, binom(n,k)>=binom(n,m) eventually on that subsequence.

Modulo two the transformation from consecutive source leaves of a fixed starting row to its left wall readings is unit triangular Pascal, hence invertible. Thus for a fixed depth-zero binary source word of n+1 free bits under the uniform model, the number of words with B≤2^(βn), for any fixed 0<β<1, is 2^((2 H_2^(-1)(β)+o(1))n). The upper bound follows from the necessary fringe thickness; for the lower bound take all words supported in a slightly thinner fringe and use the same B inequality, then shrink the slack in β. In the polynomial case only polynomially many free input bits remain in the sense of number of words: for B≤n^A any fixed integer m>A leaves at most 2m fringe bits for sufficiently large n, hence a bounded number of words, with the bound depending on A. This is a binary-model placement filter, not an assertion that prime parities are uniformly random or that the integer ceiling passes whenever its parity version does.

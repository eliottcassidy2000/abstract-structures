# The sharp nested output-bin penalty is 1/log 2 for worst-prior information loss

Fix a log span L>0 in the [deadline suffix channel](gilbreath-output-bins-input-grid-capacity-duality.md). Keep the lossless bottom bin, and add one cut at every step without moving an existing cut. If B_n is the supremum over deadline priors of I(Q;U)−I(Q;bin(U)) with n positive log bins, then
```
limsup_n (e n/L) B_n >= 1/log 2.
```
[Euler's attaining-schedule calculation](https://github.com/eliottcassidy2000/math/blob/a7873677822c958d2e2bcc5bd57aa79c54ea4d9a/research/gilbreath-nested-bank-worst-prior-information-loss.md) supplies equality (indeed a limit) for the depth-dependent longest-gap strategy. This closes the universal comparison with the unrestricted per-budget optimum; it is not the previously established largest-gap or cubic capacity criterion.

## A price even when finitely many large bins escape the adversarial prior

Normalize bin lengths to sum 1. Set A=limsup (e n/L)B_n; assume it is finite. By the [one-bin and subcollection lower bounds](https://github.com/eliottcassidy2000/math/blob/a930aa0fefd0b79c78aa4850de818f6f5414cff3/research/weil-gilbreath-deadline-all-interval-quantizers-minimax.md), the largest normalized bin is ≤M/n eventually for a finite M, and for every c>A the number of bins longer than c/n stays bounded by some K. For the latter, if the count tends to infinity along a subsequence, using all such bins in the subcollection attack gives B_n≥cL/(en)−o(1/n), contradicting c>A. This does not prevent a bounded number of large bins from appearing at every budget; they require a separate accounting argument.

Use cutoff h_n=c/n and potential P_n=sum_i (l_i−h_n)_+. For a split of x into y,z, write D_n for the drop of this potential under the split at the old cutoff h=h_n. It is nonnegative. The cutoff moves by O(1/n²); only bins exceeding the new cutoff can gain excess. There are at most K of them in the new partition, so P_(n+1)−P_n≤−D_n+K(h_n−h_(n+1)). Telescoping and nonnegativity give sum D_n<infinity.

The split increases Shannon entropy of the length vector by x H_2(y/x). Uniformly for x≤(M/c)h this increase is at most h log 2+C D_n with C depending only on M/c:

- If x≤h, the entropy increment is at most h log 2.
- If x>h but both children are ≤h, D_n=x−h, so use (h+D_n)log 2.
- If both children are ≥h, D_n=h, and the bound follows from x≤(M/c)h.
- Otherwise let the short child have length y≤h. Then D_n=y and x H_2(y/x)≤y[1+log(x/y)]. For y/h sufficiently small this is ≤h log 2 uniformly for x/h≤M/c. Otherwise h is at most a fixed multiple of y=D_n, so x log 2 is bounded by a constant times D_n.

Thus after n bins the entropy is at most c log 2 · log n + O(1). On the other hand each bin is ≤M/n, so the entropy is at least log(n/M). This forces c log 2≥1. Let c decrease to A.

The distinction is that most large bins are exposed directly by the subcollection prior, while the few that may escape it have only a finite total excess budget to spend on entropy. This is for nested contiguous interval quantizers of a supplied suffix model, not arbitrary quantizers or actual prime gaps.

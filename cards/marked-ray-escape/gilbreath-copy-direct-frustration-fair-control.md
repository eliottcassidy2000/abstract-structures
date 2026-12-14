# Direct bridge conflicts have a simple exact fair-bit baseline

The [even-copy margin law](https://github.com/eliottcassidy2000/math/blob/c0c3467067b7ac167516b41a3202939aef2f07b3/research/gilbreath_even_copy_majority_margin_sharp_interval_rule_20261214.md) finds pre-repair direct frustration 35,620 in the eight-copy million-sign replay (twist zero). Here is the fair-bit control and its limiting mechanism. This concerns adjacent strict columns, not the corridor or optimized total.

Suppose each physical sign is an independent fair bit. Let a,b<m/2 be the minority counts in two columns of even height m and t the size of the intersection of the minority sets after gauging each majority to zero. Their gauged Hamming distance is d=a+b−2t. There are
```
4 binom(m,a) binom(a,t) binom(m−a,b−t)
```
ordered column pairs with these parameters: the factor 4 chooses their original majorities, and the sets account for actual aligned physical rows. Divide by 4^m; discard d≤m/2 and sum. This gives the exact conflict probability; weighting each term by 2d−m gives the mean direct cost per edge. At m=4 both are zero; at m=8 they are **105/1024** and **35/128**. Thus for B=2^17 the fair-bit mean on all B−1 internal edges is 35,840−35/128. The actual pre-repair direct charge 35,620 is close to this mean. No probability model for the actual prime residues follows.

## What happens as the number of copies grows

Represent the two original columns as independent fair sign vectors X and Y in {−1,+1}^m. The normalized sums of X_i, Y_i and X_iY_i converge jointly to three independent standard Gaussians by the multivariate central limit theorem: the one-row vector has mean zero and covariance I, though its three coordinates satisfy a multiplicative constraint at that row. The majority gauge multiplies the third sum by the signs of the first two. In the limit this still gives a standard Gaussian because all three are independent. Ties have probability tending to zero. Hence the probability of a strict direct conflict tends to 1/2. Dividing the mean direct cost by sqrt(m) gives a limit of **1/sqrt(2π)**: the limiting cost is the negative part of that Gaussian, and the uniformly bounded second moment gives uniform integrability. This asymptotic is only on the iid control.

For fixed m the direct pre-repair edge charges on the fair tape form a one-dependent sequence, because disjoint pairs of columns are independent. In particular the two parity subfamilies of edges each admit ordinary independent bounded-sum concentration. Do not treat the whole edit cost, the intervening corridor edits, or the real prime-sign tape as independent. This calibrates which part of the quarter-to-eighth transition is already forced by the combinatorics of aligned XORs, before seeking a genuinely arithmetic effect or an integer wall bound.

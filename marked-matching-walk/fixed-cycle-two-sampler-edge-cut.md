# Fixed-cycle cut law: Borel versus ternary Catalan

In the [switch-tree samplers](https://github.com/eliottcassidy2000/math/blob/a22621432f03f800611596f8169d441c52ae38ae/research/returned-tree-chronology-fuss-catalan-and-leaf-bias.md), fix a terminal n-cycle. Draw H by choosing a uniform switch history consistent with it, or R by choosing a uniform compatible named tree. Then mark one uniformly random edge of the tree (under H, the last switch has this same split-size law). Let K be the size of the smaller component after that edge is deleted.

For each fixed k≥1 the limiting probabilities are
```
H: exp(−k) k^(k−1)/k!
R: 3 (3k−2)/k · FC_(k−1) · (4/27)^k
```
where FC_j=binom(3j,j)/(2j+1). Both are genuine probability distributions on the positive integers. At k=1 these are 1/e and 4/9, so the older leaf contrast is just the first term. For any fixed 0<α<1/2, the ratio of the chances of a balanced cut αn≤K≤n/2 in R and H tends to sqrt(6)/3. It is not an independent-edge approximation.

**Counting.** Under either sampler, conditioning on a fixed terminal cycle does not alter invariant cut-size statistics: relabeling preserves them, preserves the joint sampling measure and acts transitively on terminal cycles. Under H the tree is thus unconditionally uniform Cayley for this statistic; its order is uniform, giving the last-switch claim. The classical Cayley edge-cut count (see [Aldous–Pitman](https://www.stat.berkeley.edu/~pitman/489.pdf#page=16)) is
`binom(n,k) k^(k−1)(n−k)^(n−k−1)/((n−1)n^(n−2))` for k<n/2, halved at equality. This gives the first limit.

Under R the named tree T, before fixing the return (legitimate for this invariant), has weight prod_v deg_T(v)! by the local-order theorem. On S labeled vertices, the total of these weights is Z_s=(s−1)! FC_(s−1), including Z_1=1. Joining two trees by a named edge multiplies their ordinary weight product by (deg(i)+1)(deg(j)+1) at its two ports. Summing over port choices on a component of size s gives 3s−2, since the degree sum is 2s−2. Consequently the exact R probability for K=k<n/2 is
```
binom(n,k) (3k−2) (3(n−k)−2) Z_k Z_(n−k) / ((n−1) Z_n).
```
Again halve at equality. The fixed-k limit follows from the Fuss-Catalan asymptotic. Stirling, with multiplicative constants valid for all indices, bounds both displayed finite laws by C k^(−3/2) uniformly for k≤n/2; thus no mass escapes in either limit. For the R bound simplify the factorial ratio to n/(k(n−k)) and use FC_j≈(sqrt(3)/(4sqrt(pi)))(27/4)^j j^(−3/2). For k/n→x in [α,1/2] the two finite laws before endpoint halving are n^(−3/2)(x(1−x))^(−3/2) times constants 1/sqrt(2pi) for H and sqrt(3)/(3sqrt(pi)) for R, uniformly there. A Riemann sum gives the balanced-cut ratio.

This distinguishes choosing a physical switch from choosing a compatible description and then marking a switch. As in the [two-layer Gram repair](https://github.com/eliottcassidy2000/abstract-structures/blob/afeb9828358e120decd1d00eb0393d2306a93265/two-layer-gram-repair/odd-adic-witt-budget.md), cutting and rejoining costs depend on the two actual ports, not just on the two component sizes. No prime or tournament spectrum coverage follows.

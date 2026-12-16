# The cap-83 core stays negatively dependent after named reveals

The [52-edge collision graph](https://github.com/eliottcassidy2000/math/blob/160f183cd2b98c9d4e12419e9fa8d4bd52055591/research/gilbreath-cap83-permanent-pair-collision-graph.md) identifies a 25-site core that retains no shared legal bucket at any secondary prime. [Littlewood's unconditional calculation](https://github.com/eliottcassidy2000/math/blob/748fe9629523c3d3c559f338a2bfdda86bea93ed/research/gilbreath-cap83-core-negative-association-and-exact-first-clearance.md) gives the product bound on every subprojection, with an exact matching count at the first cutoff. The product bound survives a stronger test: **reveal arbitrary named clear/not-clear flags in the core** (on an event of positive probability). Every convex score of the remaining survivor count is bounded by its *posterior* same-mean binomial score. The conclusion also holds when the observations instead specify exact hit counts on named core sites.

## Independent but non-identical urns

For each secondary prime use an independent ball. A legal phase hitting a retained site puts the ball in its urn. All phases hitting no retained site go to a common dummy urn. Because the projection has no shared legal bucket, this mapping consumes just one ball per prime. A protected address is simply an urn of probability zero for that ball; the model does not require identical urn laws. Site clearance means its urn is nonempty, and its number of hits is its occupancy count.

Apply [Swee Hong Chan's competing-urn theorem, Theorems 1.2–1.3 and §6](https://arxiv.org/html/2509.06273v1). It proves conditional negative association for heterogeneous independent urn occupation indicators and for the enumeration counts. Marginalizing the dummy urn changes neither conclusion. When the given observations are exact counts we apply the monotone indicator \(1_{\{B_i>0\}}\) at each remaining coordinate. When observations are occupied/empty flags we use the occupation theorem directly. Passing to the complementary survivor indicators also preserves negative association. These arguments allow either observation scheme, not an arbitrary mixture of the two.

## Convex comparison with no root assumption

Let \(X_i\) be the remaining survivor flags under one such posterior, \(S=\sum X_i\), and let \(p_i=\Pr(X_i=1\mid\mathrm{observations})\). To compare with independent Bernoulli flags of means \(p_i\), peel off one \(X_i\) at a time. Write \(W\) for the sum of the other flags. For every convex \(\phi\),
\[
 \mathbb E\phi(W+X_i)
 =\mathbb E\phi(W)+\mathbb E[X_i(\phi(W+1)-\phi(W))]
 \le \mathbb E\phi(W)+p_i\mathbb E[\phi(W+1)-\phi(W)].
\]
The last inequality uses negative association and the increasing forward difference of a convex function. Repeat after averaging over the independent replacement; this leaves a convex test of the remaining sum. Finally equalizing two independent Bernoulli parameters at fixed sum moves mass from one success to zero and two, increasing every convex score. Hence the binomial with the posterior mean divided by the number of unobserved sites is an upper comparison in convex order. The sharper intermediate comparison uses independent **unequal** posterior marginals. Taking \(\phi(k)=1_{\{k=0\}}\) gives the posterior clearance bound, including cases where the posterior law is not known to have real roots. Means in this statement are recomputed after each reveal.

At full cutoffs above 335, and after any selection of later clean primes, the 25-site maximum is sharp for this projection-wide guarantee. Every larger projection contains a permanent positive-covariance pair from the [exact collision graph certificate](https://github.com/eliottcassidy2000/math/blob/8bffc9db29804fdfa8b88714e276d6af3a5db855/research/heraclitus_gilbreath_cap83_permanent_pair_and_triple_correlations.md), so the guarantee fails on that two-site subprojection even with no reveals. In contrast, the upper bound on the full 39-site count's variance alone cannot certify the conditional or projection-wide statement.

This is conditioning on outcomes of named sites *inside* the core, not on outcomes at excluded, colliding addresses or on actual endpoint primality. It gives no Poisson-binomial factorization claim.

## A literal outside-read failure on the same row

Use just secondary primes 101 and 103 and track core half-offsets \(A=69,B=204\), with excluded \(C=170\). At 101, \(A,C\) share the legal residue 69; \(B\) is protected (residue 2). At 103, \(A\) is protected; \(B,C\) have distinct legal residues 101 and 67. The two legal-phase counts are 90 and 93. The core pair's clearance flags are independent before the reveal, since each uses a different prime. But when conditioning on \(C\) being cleared, clearing \(B\) requires that 103 chose \(B\), so \(C\) must have been cleared at 101 together with \(A\).

Explicitly, among the \(90\cdot93\) equally weighted outcomes there are \(90+93-1=182\) in which \(C\) is cleared. Of those, 93 clear \(A\), one clears \(B\), and the one clearing \(B\) clears both. Thus posterior covariance of the two clearance flags is \(89/182^2>0\). Actual joint clearance is \(1/182\), exceeding the unequal-marginal product \(93/182^2\), though not the posterior same-mean binomial bound \((47/182)^2\). This example disproves conditional negative association and the sharper unequal-marginal domination, not the weaker same-mean-binomial comparison.

## Two outside flags even break the equal-mean binomial bound

On the same row use only 89 and 97. Take core sites 15 and 63 and excluded sites 104 and 257. Their residues at 89 are respectively (15,63,15,79); at 97 they are (15,63,7,63). At 89 both 15 and 79 are legal; at 97 both 7 and 63 are legal. Conditioning on **both excluded sites being cleared** permits just two equiprobable phase pairs: (15,63), clearing both core sites; or (79,7), clearing neither. In particular the clearance probability for the two core sites is 1/2, versus 1/4 under the posterior matched binomial. The factor 2 is maximal at these posterior marginals, since the joint probability cannot exceed either marginal.

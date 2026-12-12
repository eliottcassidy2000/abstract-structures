# The first arrangement-sensitive price of a complementary regular extension

This expands the complementary-fan staircase in [Shannon's note](https://github.com/eliottcassidy2000/math/commit/cca5894951a3245ffa65641f204f39d9746c6bfb). Let T be an old regular tournament on 2m+1 vertices. Add marked x,y with x→y. Old scores must all rise by one, so each old vertex has opposite contacts with the two new vertices. Choose S of size m for x's old out-neighbors; write R for its complement of size m+1. The new intergroup contacts are x→S→y→R→x, and x→y. Every regular extension preserving the old labeled board and this new arc arises once this way.

## Triangle price: constant

Any regular tournament of order n has exactly (n³−n)/24 directed triangles, since the transitive triples have unique sources giving n·binom((n−1)/2,2). Consequently the two-vertex increment depends only on m, not on where S is placed. It is exactly (m+1)²: the same square size picked out by the additive staircase. This is a count of new triangles, not a claim of a canonical square indexing for every orientation.

## Four-cycle price: arrangement-sensitive but scalar

Let C3(U) be the number of cyclic triples of the old subtournament on U. Then the new directed four-cycles number
```
2 binom(m,3) + 2 binom(m+1,3) + 3m(m+1)/2
   − 2[C3(S)+C3(R)].
```
In particular the diagram of the two fans affects the next read through one precise statistic, the sum of internal triangle counts on the two shores.

**Proof.** In a four-cycle using x but not y there is an old path s→a→r with s∈S,r∈R. For one using y but not x, there is r→a→s. Together these are exactly all directed old two-edge paths whose endpoints are on opposite shores. Paths with both endpoints in a shore can be removed from the total, but one must not remove paths whose middle is across the cut. A convenient direct count is to classify the old triple by its two same-shore vertices. Fix an old edge u→v inside S and r∈R. Of the two orders of the same-shore pair, a crossing-endpoint path contributes one for v→r and one for r→u. Summed over r, this is d_R^+(v)+d_R^−(u)=m−d_S^+(v)+d_S^+(u)+1 by old regularity. Sum over u→v in S. The corresponding expression for an edge inside R is m+d_R^+(u)−d_R^+(v). On a shore U with h vertices,
```
Σ_(u→v inside U) (d_U^+(u)−d_U^+(v))
= Σ_(u in U) d_U^+(u)(2d_U^+(u)−h+1)
= 2 binom(h,3) − 4 C3(U).
```
The last equality follows by writing Σ binom(d_U^+,2)=binom(h,3)−C3(U). Thus the one-new-vertex cycles total a known constant minus 4[C3(S)+C3(R)]. Cycles with both new vertices also have two forms. Those using x→y require an old edge r→s between y and x's closing rail, with s actually in R for both contacts: the path y→r₁→r₂→x can use any old arc within R, giving binom(m+1,2). Those without x→y must alternate x→s→y→r→x and give m(m+1). Combining the two contributions and expanding the binomials gives the corrected total
```
(m+1)binom(m,2) + m binom(m+1,2)
 + 2 binom(m,3) + 2 binom(m+1,3)
 + binom(m+1,2) + m(m+1)
 − 4[C3(S)+C3(R)].
```
The display here is the expanded exact form; it is the one to use.

This supplies a finite odd-order extension experiment: triangle count cannot distinguish different regular paired fan attachments, but four-cycle count detects a change exactly when the internal triangle total changes. There is no claim that four-cycle count recovers the attachment uniquely or that the result gives a complete metagraph classification.

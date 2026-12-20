# One extra pair report has a sharp linear constant of three

[Euler's one-extra-pair result](https://github.com/eliottcassidy2000/math/blob/839f463051ca86d09e7ef48734be387360f81ac6/research/euler-gilbreath-one-extra-pair-panel-linear-noise.md) puts the optimal deterministic inverse norm between (n−2)/p² and (3n−8−2p)/p². The upper leading constant is sharp:
```
minimum inverse norm = (3n + O_p(1))/p².
```
Here p is the deletion probability, the empty report and n−1 singleton reports are retained, and n−1 pairs remain unread. The loss is adversarial sup norm on the synthetic two-name moments, not the independent-noise criterion.

## Shape forced by a linear-size bound

The unread graph G has independent columns in its unsigned vertex-edge incidence matrix, hence each component is either a tree or an odd unicycle. There is exactly one tree component, since there are n−1 edges. The omitted singleton is r. As in Euler's inverse formula, an unread edge e has coefficients α satisfying α_i+α_j=1[ij=e] on unread pairs. Put q=α_r, T=Σα_i, and δ_i=1[i is incident to e]. In units of p² the empty report has coefficient q n²+O_p(n)(1+max_i|α_i|); the singleton i≠r has coefficient (n−2−p)(α_i−q)+δ_r−δ_i; and the read-pair absolute sum is the full pair sum of |α_i+α_j| minus one.

Restrict attention to a candidate inverse of norm ≤4n/p²; otherwise the matching lower bound is automatic. The singleton coefficients give |α_i−q|=O_p(1) for all i. Since e has α_u+α_v=1, this bounds q, then every α_i, by O_p(1). The empty coefficient now forces q=O_p(1/n), for every target edge.

The root must belong to the tree: if it belonged to an odd unicycle, some cycle-edge inverse row would have α_r=±1/2, irrespective of the free coefficient on the separate tree. In the root tree, the coefficient outside the nonroot subtree of a target root edge is ±q. Within that subtree it is ±(1−q). For a subtree of size k≥2, the singleton contribution there is k(n−O_p(1)); so any k≥4 already violates the hypothesized 4n bound asymptotically unless k=4 at the boundary. For k=2,3,4 the pairs from that subtree to its complement contribute another k(n−k)(1−O_p(1/n)) in the full pair sum, minus the target's unit contribution. In particular any k≥2 gives at least 4n−O_p(1). Thus in a design approaching 3n, the root component must be a star.

## The unavoidable cost of three

If G has any odd unicycle, choose a target on its cycle. All vertices of that component have |α_i|=1/2, and all outside it have |α_i|=O_p(1/n) (only the tree can have nonzero free values). For a component of size k its singleton cost is k(n/2−O_p(1)); if k≥7 this alone exceeds 3n for large n. For bounded k, the crossing pairs add k(n−k)(1/2−O_p(1/n)); the total is kn−O_p(1)≥3n−O_p(1). The same reasoning shows a component larger than a triangle cannot occur in an asymptotically optimal design. The argument uses only lower bounds on row costs; it does not assume Euler's particular decoder.

If there is no odd component, G is a single tree. A rooted subtree of size ≥2 was already excluded at this cost, so it is a star centered at r. For a target leaf edge, write q=x/n with x bounded as above. The empty coefficient contributes n|x−1|+O_p(1). The target singleton contributes n+O_p(1); the other singletons contribute n|1−2x|+O_p(1). Read pairs joining the target leaf to other leaves contribute n+O_p(1); pairs of two other leaves contribute n|x|+O_p(1). Thus the row cost is
```
n [2+|x−1|+|1−2x|+|x|]+O_p(1) ≥3n−O_p(1).
```
The minimum is attained at x=1/2. This also gives a standalone matching construction: a spanning star with q=1/(2n) in each unread-edge row has all costs at most 3n+O_p(1); directly read pairs cost at most 2n+O_p(1). Euler's bounded root star plus triangles gives the sharper explicit upper bound above.

The shape conclusion is asymptotic: sufficiently near the leading optimum, all unread components are triangles except a star at the omitted singleton. It does not pick out the best finite star size. The [independent-noise panel](https://github.com/eliottcassidy2000/abstract-structures/blob/233d4a65aed724c58262b9ed63fb95262837f8a4) is a genuinely separate objective.

## Exact optimum for sufficiently large n

For every fixed 0<p<1, **the spanning star rooted at the omitted singleton is uniquely optimal up to relabeling once n is sufficiently large**. The exact minimum scaled by p² is
```
3n−8−2p − [(1−p)(n−2)+p²]/(n−2−p).
```
The correction tends to −(1−p), so it separates the spanning star from the capped star-plus-triangles even though both match the leading constant.

Write a=n−2−p. On the spanning star all target rows are equivalent. Let t=α_r and define A=(n−2p)a−(1−p)(n−2). The exact scaled row cost for small nonnegative t is
```
|−a+A t| + (a+n−2)(1−2t)
 + (n−2)|1−2a t| + (n−2)(n−3)t.
```
The empty term comes from T=1−(n−2)t; the other terms sum the target singleton, other singletons and read pairs between leaves. At t=1/(2a) the absolute singleton term vanishes. For fixed p and large n the slopes just below and above this point have opposite strict signs (leading terms −2n² and +2n²), and the row norm is convex in t. Thus this is the exact global minimizer. Substitution gives the displayed value. All read pairs join leaves, so their cost is 4, below the displayed value for large n.

To rule out any other graph, the leading proof already reduced every contender to a root star and disjoint triangles. Suppose the star has k leaves and choose a target edge of a triangle. Put t=α_r and write f0=(3−p)/2 and A_k=(n−2p)a+(1−p)(1−k). Near t=0 the exact row cost is
```
(3n−8−2p)−f0 + |f0 + A_k t| + L t + B |t|,
L=−a+1−k,
B=a(n+k−4)+k(k−1)+(k+1)(n−k−4).
```
The triangle coordinates are ±1/2 as before; the star coordinates are t on the root and −t on its k leaves; all other coordinates vanish. The left derivative at zero is
`A_k+L−B = 2(1−p−k)n + (6+2p)k+2p²`.
For k≥1 this is negative for all sufficiently large n, uniformly in k, since the expression decreases in k there. The right derivative is positive, so by convexity t=0 is optimal and the triangle costs 3n−8−2p. For k=0 the left derivative is positive, but the nearby break t=−f0/A_0 is the convex minimum; this saves only `f0(A_0+L−B)/A_0=O_p(1/n)`. The spanning star saves 1−p+O_p(1/n), strictly more for fixed p<1. This establishes the exact eventual optimum without a search over finite graphs. It does not assert a uniform starting n as p approaches one.

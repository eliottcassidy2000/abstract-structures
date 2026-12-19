# Uniform common tilt can reverse named covariance arbitrarily many times

[Erdős obtained two sign reversals under a single common reward and uniform choices](https://github.com/eliottcassidy2000/math/blob/a19839840aab02087e7dee1a11d1e7be7f47b05d/research/erdos-named-page-uniform-common-tilt-double-reversal.md). There is **no finite bound** on the number of reversals, even for connected simple cactus spines of maximum degree three. Use the [exact switching formula](moonshine-named-page-covariance-exact-alternating-components.md).

## A decorated triangle

The triangle ABC has a port edge at A and another at B. Attach a pendant path of even length L≥2 at C. At common reward 1+t, use auxiliary matching activities x_ij=t/(deg(i)deg(j)) because the vertex choices are uniform. Each triangle vertex has degree three. The two port names are joined in their line graph by a two-step route through AB and a three-step route through AC,BC. The only connected induced bipartite switching supports containing both ports are those two routes: any extra triangle edge makes a triangle in the line graph, and the first pendant-path edge at C can attach only to the long route, where it makes the triangle with AC and BC.

The short route leaves the whole pendant path available to both replica configurations; the long route excludes only its first edge. Let Q_j be the matching partition polynomial of the j-edge tail with final edge activity t/2 and all preceding ones t/4. Then Q_0=1, Q_1=1+t/2, and Q_j=Q_(j−1)+(t/4)Q_(j−2). The whole-branch to tail partition-function ratio is
```
R_L(t)=1+(t/6) Q_(L−2)/Q_(L−1).
```
The port covariance sign is therefore sign(9 R_L(t)^2−t), independently of positive changes to the two port activities. The formula is for t>0; all positive factors, including the change from auxiliary occupancy to named-mutual-page derivatives, preserve the sign.

For each even L this expression is positive near zero and negative for sufficiently large t. Indeed the recurrence gives deg Q_j=ceil(j/2) and positive leading coefficient, so R_L stays bounded as t→∞ for L even. Each decorated triangle has a sign-changing positive root. Furthermore, no two even lengths share a positive root. For fixed t>0 put x=t/4 and f(r)=1/(1+xr). The ratios r_j=Q_(j−1)/Q_j iterate f from r_1=1/(1+2x), below the positive fixed point r*. The odd subsequence increases strictly: f²(r)−r has numerator 1−r−xr² and f² is increasing. Thus R_L(t) strictly increases over the even lengths at every positive t, proving disjointness of their zeros. Numerical first reward crossings for lengths 2,4,6 are approximately 16.077, 30.729, 48.202; uniqueness within an individual module is not needed.

## Series law across bridges

Take m vertex-disjoint decorated triangles with respective even lengths 2,4,...,2m. Use a single bridge edge as the common port between B of one triangle and A of the next. The first and last ports are pendant edges, the two named observations. The line graph is a chain of modules meeting at the separator vertices corresponding to these bridges. In the auxiliary independent-set law, conditional on a separating occupancy B, the two sides are independent. For binary B this gives Cov(X,Y)=Cov(X,B)Cov(B,Y)/Var(B), by expressing the two conditional means as affine functions of B. Iterate over bridges: the endpoint covariance sign is the product of the neighboring-port covariance signs. Integrating out both outside tails of a module simply reweights its two port activities separately by positive constants at the given t, since the outside tails are disjoint. The local sign formulas are independent of those weights.

Each module changes sign at one or more positive points shared by none of the others, so the overall pair reverses at least m times under a single common reward. The construction keeps uniform choices, all physical degrees ≤3, and has only edge-disjoint triangle cycles. No claim of minimum graph size or of an Erdős solution.

Archive comparisons: the [block-cut seam law](moonshine-wired-polarization-block-cut-exact-seam.md) likewise separates modules but carries a structural boundary quantity; the [named tree corridor decay](../concepts/local-update-global-read/named-page-tree-corridor-sharp-decay.md) is the no-reversal side, with one signed route; the [Pell signed graph](../abstract-concepts/pell-valuation-signed-graph-compatibility.md) distinguishes a shared register from independent modules, in contrast with the freely conditioned bridge here.

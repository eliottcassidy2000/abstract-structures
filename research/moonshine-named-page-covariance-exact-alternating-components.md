# Exact named-page covariance at arbitrary positive tilt

[Erdős’s weak-tilt distance law](https://github.com/eliottcassidy2000/math/blob/c0b824e9d656f114285a80143f9a5f0b1fb9d22e/research/erdos-private-page-matching-tilt-shortest-path-covariance.md) follows the shortest paths in the line graph of a spine. All paths can be retained by a two-placement switching identity.

Let L be the line graph, let z_i>1 be the named reward for the mutual page i, x_i=w_i(z_i−1), and Z be the independence polynomial of L at x. For distinct a,c, the exact named covariance is
```
(z_a/(z_a−1)) (z_c/(z_c−1)) / Z²
  · sum_S (−1)^d(S) (prod_{i∈S} x_i) Z(L\N[S];x)² .
```
The sum is over connected induced bipartite vertex sets S of L containing a,c; d(S) is the distance between a,c in S (only parity matters). The right side is evaluated at any strictly positive x. Limits cover rewards equal to 1.

**Switching proof.** For the auxiliary random independent set at activities x, split its unnormalized weights into Z_11,Z_10,Z_01,Z_00 according to (a,c). Its covariance numerator is Z_11 Z_00−Z_10 Z_01. In either product view an ordered pair (I,J) of independent sets with a∈I\J. If c lies in a different component of I△J, swap the colors of that component and cancel the pair with one from the opposing product. Otherwise keep S as their common component. It is induced, connected and bipartite. Its alternating coloring is uniquely fixed by a∈I, so the sign is positive exactly when a,c have the same color. Each vertex in S contributes one x. No vertex in N[S]\S can belong to either set: if in just one it would be joined to S or would violate independence, and if in both it would violate independence. On L\N[S] the two independent sets are arbitrary, giving the square. For the named page covariance replace x_a∂_a and x_c∂_c on log Z by z_a∂/∂z_a and z_c∂/∂z_c respectively, which gives the displayed factors.

**Tree spine.** In a line graph, an induced bipartite component is a path or an even cycle (it is claw-free and triangle-free). On a tree spine the even cycles are absent, and every induced path between given edges is the unique natural edge corridor. Longer S can extend that corridor at either end but cannot alter its parity. Thus the sign is exactly (−1)^d for *all* positive rewards, not merely infinitesimally; different components give zero. The same observation applies to any spine in which all induced bipartite connected witnesses for those names have the same parity.

**First odd-cycle reversal.** On a five-cycle spine take edge labels 0 and 2 in circular order. The witnesses are the short path {0,1,2}, its two one-edge extensions {0,1,2,3} and {0,1,2,4}, and the long path {0,4,3,2}. Each has its full neighborhood equal to the five-cycle. Therefore the signed sum is
```
x_0 x_2 [x_1(1+x_3+x_4) − x_3 x_4].
```
Under uniform vertex choices on the five-cycle, all w_i=1/4. At equal reward the bracket is x+x²>0, so *common* reward does not reverse this example. Named rewards do: take x_3=x_4=1 and vary x_1 across 1/3, keeping x_0,x_2 fixed. In terms of physical rewards z_i=1+4x_i, holding z_3=z_4=5 makes z_1=7/3 the crossing. Even a *common* reward reverses the covariance if the vertex choices are nonuniform. Write e_i={i,i+1} and let r_i be the probability of choosing e_i at vertex i, with r_1=1/16 and all other r_i=1/2. Then w_1=1/32 and w_3=w_4=1/4. Substitution x_i=t w_i makes the bracket t/32−3t²/64, so its sign changes exactly at physical reward 1+t=5/3. The identity cleanly distinguishes routes of competing parity from their positive extensions.

Archive links: [two spine matchings](moonshine-wired-private-page-spine-matching.md) describe attainable arithmetic readouts but not covariance of named events; [Pell signed overlaps](../abstract-concepts/pell-valuation-signed-graph-compatibility.md) use parity to classify simultaneous valuations, whereas here opposite-parity terms compete; the [cross-fold seam](../concepts/cross-fold-seams/README.md) is an analogue of keeping the full return path instead of an endpoint-only summary. This is not a result on an open Erdős conjecture.

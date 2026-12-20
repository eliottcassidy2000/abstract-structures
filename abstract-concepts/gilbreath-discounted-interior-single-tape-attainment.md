# Near flat weights, one tape attains the interior discounted-flow optimum

[Euler found a deterministic convex-hull gap away from q=1](https://github.com/eliottcassidy2000/math/blob/main/research/euler-gilbreath-exception-discounted-flow-deterministic.md). It cannot persist all the way to q=1 for a strictly positive stationary target. The following stronger statement holds for any finite strongly connected directed graph.

**Theorem.** Fix an entrance v and a strictly positive unit stationary edge law u. There are a neighborhood of u and a q₀<1 such that, for q∈(q₀,1), every nonnegative flow in that neighborhood satisfying
```
out(x) − q in(x) = (1−q) δ_v
```
is the discounted histogram of **one deterministic walk** starting at v. In particular, for all q sufficiently close to one, the best TV distance to u is exactly the same over single tapes and mixtures, not merely to first order. The neighborhood and threshold may depend on the graph and u.

## Equal-length return words fill a simplex

Normalize edge laws to mass one. The affine spaces of the marked discounted equation vary continuously down to the stationary affine space: delete the equation at v and add the mass-one equation, which have constant full rank near q=1. At q=1, deleting one divergence row removes the sole row dependence on a strongly connected graph; the mass row is independent because a directed cycle has positive mass and zero divergence.

The means of finite closed walks based at v are dense in the circulation polytope. To see this, express a circulation as a mixture of directed cycles, approximate its coefficients by rational cycle repetition counts, and use fixed paths from v to each cycle and back. Making the repetition counts large makes the connecting paths negligible. Since u is in the relative interior, choose finitely many such rooted loop means spanning a simplex that contains u in its relative interior. Repeat each loop to make their lengths a common L; this does not change their means.

For q<1 let ν_i(q) be the normalized q-weighted edge law within one copy of loop i, so its jth edge has weight (1−q)q^j/(1−q^L). Each ν_i lies in the marked affine space (equivalently it is the law of endlessly repeating that loop), and ν_i(q) converges to its chosen loop mean. By affine continuity, their simplex contains every point of the marked affine space sufficiently close to u, for all q sufficiently close to one.

Put r=q^L and let m be the number of chosen loops. Once 1−r≤1/m, this whole simplex is exactly the set of laws attainable by concatenating chosen loops at v. Indeed in any barycentric coordinate vector some coordinate is at least 1/m. Choose that loop, subtract weight 1−r from that coordinate, and divide the remaining coordinates by r. This remains in the simplex and iterates forever. The remaining discounted mass r^j vanishes, giving exact realization. The return-to-v requirement is what makes the chosen sequence physically one walk.

Finally a fixed barycentric combination of the ν_i(q) converges to u, so the convex TV optimum tends to zero. Every optimizer is then in the neighborhood proved attainable. The periodic-loop block construction improves [Hausdorff-order approximation](https://github.com/eliottcassidy2000/math/blob/2d2b49dee2237d1caf3e61f9aa027b64b928fc8d/research/riemann-gilbreath-overlap-discounted-flow-hausdorff.md) to exact interior coverage. It does not give coverage at the faces or at discounts bounded away from one.

For the marked Gilbreath word-overlap graphs, arbitrary input sign tapes realize these walks. Thus the sharp TV coefficient **39/32** at the all-zero width-eight stride-two entrance from [the distance calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/03e1b30d0f09a5069996044740700580f69c17ad/abstract-concepts/gilbreath-discounted-transport-distance.md) is sharp even for one tape. This does not assert attainment by consecutive primes.

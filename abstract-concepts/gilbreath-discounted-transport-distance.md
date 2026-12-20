# Transport distance prices the discounted overlap obstruction

The [discounted-flow note](https://github.com/eliottcassidy2000/abstract-structures/blob/e22fbe557cb5bcb17f7fd7e2da83a1f6c50e0acd/abstract-concepts/gilbreath-overlap-discounted-flow-and-balance-gap.md) asks whether the shared-state bound is sharp in the convex hull for longer overlaps. In general it is not. At a symmetric entrance, the sharp first-order coefficient is **half the mean undirected distance from the entrance**, not just the probability that the shared word differs. This complements [Riemann's single-walk order-of-magnitude theorem](https://github.com/eliottcassidy2000/math/blob/2d2b49dee2237d1caf3e61f9aa027b64b928fc8d/research/riemann-gilbreath-overlap-discounted-flow-hausdorff.md).

Let u be a strictly positive stationary edge law on a finite strongly connected digraph, π its vertex marginal, and v the marked entrance. Let x range over nonnegative discounted flows out(x)−q in(x)=(1−q)δ_v; this is the convex hull of all discounted paths. Suppose the digraph has an edge-reversing involution preserving π and fixing v. Then
```
min_x TV(x,u) = (1−q)/2 · E_{Y∼π} dist_und(v,Y) + O((1−q)^2).
```
The lower bound holds without the involution and for individual tapes. For example, at every q<1 the mean distance divided by [2+(1−q) diam_und] times (1−q) is a lower bound, by testing the edge score dist(v,tail)−q dist(v,head), whose oscillation is at most that denominator.

## Sharp first-order proof

Put ε=1−q and x=u+εz. Then Σz=0 and (out−q in)z=δ_v−π. At ε=0 the smallest ℓ¹ norm of a signed flow with divergence δ_v−π is E dist(v,Y): the distance potential gives the lower bound, and sending π(y) along a shortest undirected path to each y attains it, using negative flow for any reversed edge.

Zero total edge sum causes no extra cost at the stated entrance. Apply edge reversal, negate the flow, and average with the original. The resulting divergence is unchanged, the total edge sum is zero, and the norm cannot increase. To pass to q<1, take a bounded right inverse of divergence on the space of zero-sum edge flows (first choose any inverse into signed flows, then subtract a multiple of a cycle to normalize the sum). A small linear perturbation gives a right inverse for out−q in on that same subspace. Correct the limiting optimizer by O(ε). Strict positivity of u makes u+εz nonnegative for sufficiently small ε. This proves the stated asymptotic and uses no assertion that one deterministic tape attains it.

## Width eight and stride two: the coefficient is 39/32

The shared state has six bits, or three letters over an alphabet of size four, and the uniform vertex law has 64 states. Start at the all-zero state, fixed by reversal of the three letters. The undirected distance layers have sizes **1,6,21,36**. At distance one the nonzero letter can occur only at one of the two ends. Within distance two one of the end letters must still be zero and all such states are reachable. Within distance three every state is reachable. The sharp convex-hull coefficient is therefore (6+2·21+3·36)/(2·64)=**39/32**. It is strictly larger than both the one-shared-word coefficient 63/128 and [Euler's lag-two coefficient 7/8](https://github.com/eliottcassidy2000/math/blob/d1a11ef88698f8aca19e4228dd11a2c34d085dea/research/euler-gilbreath-overlap-word-balance-gap.md). Even randomized paths pay for intermediate shared states. [The return-loop construction](https://github.com/eliottcassidy2000/abstract-structures/blob/a889ae24e7a02cbc29e873cb246c428e2dec2fad/abstract-concepts/gilbreath-discounted-interior-single-tape-attainment.md) also attains the mixed optimum on one arbitrary tape for q sufficiently close to one.

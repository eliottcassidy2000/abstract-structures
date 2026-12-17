# An intrinsic regenerative tail criterion beyond square waves

The [active-mass iff for square waves](https://github.com/eliottcassidy2000/math/blob/05e2eb0593baa24890db9c9233001f8d0c480cbc/research/gilbreath-active-square-wave-mass-exact-crossing-tail-criterion.md) can be stated for arbitrary zero-return pulse shapes. Count their actual overflow, rather than estimating variation from the physical length.

Take iid cycles of finite mean length B, in stationary renewal sampling. Each cycle carries a zero-return signed residual path (increments may be zero), of maximum absolute height M, with E M² finite at regeneration. For wall height x, run the clipped walk on one complete residual cycle from zero, adding the residual increments. Write O_x for its total unsigned overflow. Then uniform integrability of greedy crossing counts for **every** fixed height uh on strips of length floor(Th²), every fixed T>0, is equivalent to
```
x E O_x → 0   as x→∞.
```
The result remains true if one adds a base whose switching reward at each fixed positive scaled price, divided by h, is uniformly integrable (e.g. the [finite-variance truncated martingale base](https://github.com/eliottcassidy2000/abstract-structures/blob/1b7d3e5b64ef8f482ff16efd660403ed97c6b30e/abstract-concepts/gilbreath-mixing-obstruction-still-passes-crossing-tail.md)). This generalization concerns the whole family of positive rescaled levels, not a sharp iff at any one prescribed level.

## Compare stationary measured overflow with a fresh walk

For a fixed x=ch, keep only cycles with M≥x and replace all other residuals by zero. Call the result the high path. A strip touches a high cycle with probability tending to zero: the probability at its first site is E[B 1_{M≥x}]/E B→0; the expected number of new high cycles in the strip is at most (Th²+1)P(M≥x)/E B=o(1). Finite E M² gives the latter little-oh.

Now record the overflow at each step by using the clipped phase started from zero at the **start of that step's cycle**, even if the cycle began before the strip. This is a stationary sequence of local charges. Its expected sum in the strip is floor(Th²) E O_x/E B by renewal weighting. Cycles omitted from the high path have O_x=0.

This charge differs from the actual clipped overflow on the high path started at the beginning of the strip by at most 2x per high cycle touched. For two initial phases driven by the same increments, clipping preserves order and only shrinks their difference. On each step the absolute difference of their unsigned overflow magnitudes is at most the decrease in phase distance: the signed overflow is monotone in the incoming phase, and unsigned overflow is its absolute value. Telescope across the portion of a cycle to spend at most the initial phase distance 2x. No overflow occurs on the zero increments between high cycles. Thus the expected discrepancy divided by h is o(1), including the first cut cycle. The free terminal score differs from the central overflow by at most x on the rare event that a high cycle is touched, and is zero otherwise. We conclude
```
E[ W_(ch)(high)/h ] = (floor(Th²)/(h E B)) E O_(ch) + o(1).
```
Here W_x is the free signed switching payoff at cost 2x per switch. The two-score clipping identity applies to arbitrary increments, including zero. Its left-hand random variable vanishes off an event of probability o(1); it is uniformly integrable exactly when its expectation tends to zero.

## Bring back the remaining paths

The low residual path stays within absolute height x, hence its partial sums from the start of a strip stay within 2x. A path with prefix norm at most 2x has switching payoff at any wall exceeding 2x of at most 4x: compare it to zero by [prefix transport](https://github.com/eliottcassidy2000/math/blob/1242ba26b350bd560e473c8bad2e043f6ae3c7b1/research/gilbreath-overflow-prefix-transport-strictly-weaker-than-hamming.md). Also W_(a+b)(f+g)≤W_a(f)+W_b(g), by evaluating one sign schedule in both summands.

For sufficiency, split any target wall into positive portions for the base, high part, and low part, taking the high threshold small enough that the low part is absorbed by its portion. The high payoff divided by h has vanishing mean by the criterion; the others are uniformly integrable. Apply the [first-crossing comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/ad9d2db9fa2bced918539c4086659160939f9522/abstract-concepts/gilbreath-excursion-count-tail-test.md). For necessity of the criterion, fix x=ch. If all crossing counts are uniformly integrable, the same comparison shows the whole path's payoffs are uniformly integrable at **every** positive scaled wall. To bound W_x(high), choose the high cutoff at ηx with η<1/10: the low residual then fits a small wall, and W_x(high at ηx) is bounded by a smaller-wall payoff of the whole path, a base payoff, and a constant times x. Its stationary local charge at wall x is still precisely E O_x, because ηx≤M<x cycles have zero overflow when started from zero. The same rarity and discrepancy estimate applies with cutoff ηx, so uniform integrability forces x E O_x→0. Fixed c and integer h suffice, or take h through all real values tending to infinity; monotonicity of O_x and rounding squeeze the intervening x.

For a square wave, cycles with run length at least 4x give overflow comparable to the active length (after at most one startup run); cycles of length scale below x give none. This recovers the active-mass criterion. For irregular pulses, O_x measures actual repeated motion and can be much smaller than length or raw variation. No regenerative decomposition of prime gaps is asserted.

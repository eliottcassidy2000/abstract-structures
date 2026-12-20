# Prefix-position wheel automaton

**Type:** exact finite-state reduction and finite prime-gap seed certificate.

**Carrier.** Positive half-gap bands of two values ℓ and ℓ+2, with named order, origin p, and a finite set of divisibility tests. The state at each layer is the number of upper-band choices already used; physical position is p plus twice the accumulated lower gaps plus four times that number. An accepted directed path need not be a consecutive-prime tape. Preserve named layers and transitions, not a histogram or just the final state.

**Projection.** Forward and backward reachability give exact per-site supports in the wheel relaxation. An exact price, such as an online gap query, removes incompatible edges, not a state with unrelated surviving incoming paths. The Cartesian product of projections is sound for sufficient difference bounds, but it forgets correlated alternatives. A singleton interior layer splits the wheel paths into independently concatenable segments; this is a promising exact readout before the absolute-difference map.

**Verified witness.** [Full proof and replay](https://github.com/eliottcassidy2000/math/blob/e83a18ddb1dc84b61c150000f76bcb3f9fc60d10/research/weil-gilbreath-row110-wheel-prefix-2497-online-reads.md): on the first 262,144 odd-prime half-gaps, with only the origin 3 and wheel through 47, at most four states occur at a layer. Wheel support forces 186,448 previously two-choice sites and 2,497 extra online gap queries suffice for the exact row-110 seed and the binary row at 112. No fixed-width theorem or indefinite renewal follows.

**Scope check.** [A same-span example that survives the 47-wheel](https://github.com/eliottcassidy2000/math/blob/1113490a12a820967831387a987139f1cbcaaf37/research/littlewood-gilbreath-row110-coarse-endpoint-wheel-four-obstructions.md) breaks the seed, so these coarse observations alone do not suffice even if both endpoints are supplied. A next test is exact mixed-difference replay on path alternatives between singleton layers.

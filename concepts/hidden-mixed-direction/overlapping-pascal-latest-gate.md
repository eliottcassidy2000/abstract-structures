# Overlapping Pascal masks: count visits before the latest gate

**Use when:** independent XOR controls overlap at different addresses, but the desired observable is an integer or p-adic lift. Start from [marked XOR / even-run restart](../../abstract-concepts/marked-k4-xor-and-gilbreath-even-block-restart.md), then distinguish the joint image of one board from the span of all mixed differences.

**Exact transport.** Put Rule 90 masks on a Collatz parity tape and decode in Z₂. With r distinct starts, latest b, depth t≥1, the mixed difference is divisible by 2^(b+r−1). Its next bit is the product of prefix-visit parities of the masks through b, not the number of sites in their joint intersection. For the Pascal stencil each prefix parity is the binomial at depth t−1 and displacement b−start. Proof and 27/127 fixtures: [research note](https://github.com/eliottcassidy2000/math/blob/24f628a2db34289f60e23f93b82bc5e8584949ce/research/fermat_collatz_pascal_mixed_gate_seam_27_127_20261214.md).

**Why the marks matter.** Multilinear XOR terms cost one factor 2 per extra control; reaching the latest gate at the earliest possible digit forces a disjoint assignment of controls to visited addresses. This uses ordered addresses, not just the number of overlapping taps. In the Gilbreath integer board, a single extreme path still has coefficient ±1 regardless of response-lattice saturation. At depth 127 the actual normalized prime-gap *parity* closes to the mod-4 comparison of two odd primes 128 slots apart; integer height is not read by this closure.

**Do not transfer:** Collatz's inverse uses denominators that are powers of 3, so this comparison is at 2 and does not provide the mod-3 depth-127 rank. Nor does having a realizable 2-adic tape produce a legal consecutive-prime block or a positive Collatz descent.

**Related:** [the canonical mixed-direction index](README.md); [prime-residue OR versus Pascal](../../abstract-concepts/prime-residue-or-pascal-pulse.md).

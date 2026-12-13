# Whole-probe faults are prime-residue cuts

The [probe latency result](https://github.com/eliottcassidy2000/math/commit/6f1732857c391fe253463e702016a66d4eb0c64d) optimizes exact reads; the [snapshot error card](selfridge-rule90-single-error-correction.md) assumes a promised family. The [whole-trace distance theorem](https://github.com/eliottcassidy2000/math/commit/50012908a69ad85c2658223348133a656537e4a0) allows arbitrary seeds and replacing every time value at a faulty probe.

**Mechanism.** Multiply the two spatial reflections centered at probes to obtain a translation. Surviving probes fail to determine the seed exactly when they are all in one obstructing prime-residue class. The largest such class gives the exact worst-case probe-block distance. Consecutive probes minimize the largest class. When n≡2 mod 4 and the field has odd characteristic, omit prime 2 from the obstruction: antipodal terms sum to 2x, not zero. The finite time window must include that antipodal read. An erasure and a malicious replacement spend one and two units of distance, respectively.

This is a joint marked-read condition, not a count of independently informative sites. It does not give the optimum read latency in the noisy model.

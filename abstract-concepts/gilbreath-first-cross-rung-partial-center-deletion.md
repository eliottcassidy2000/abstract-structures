# First cross rung: partial deletion between star centers

**Carrier:** Two even shores of size s, with total XOR trusted and every odd–odd cut requiring 2s−1 reads.

**Minimum-cross model:** Exactly s crosses force leaf-to-center stars in one direction. Every deleted internal edge is between centers. With r centers the cut constraints give the exact savings min(binomial(r,2),s/2−r) at the maximizing r. Partial deletion can beat the largest feasible full clique deletion.

**Unrestricted:** At s≥8 at least s²−s/2+3 reads are needed. The resulting global budgets at s=4,6,8,10,12 are 16,35,63,98,141; larger sizes are not settled. This is a finite error-correcting observation model, not a prime-run estimate.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/06b5c37b62c8f8ee9050f9363cbfc91324f79a31/research/weil-gilbreath-first-cross-rung-minimum-cross-and-sharp-small-shores.md).
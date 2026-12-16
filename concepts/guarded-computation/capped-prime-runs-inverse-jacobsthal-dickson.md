# Three separate prime-run questions: a wheel break, an orbit length, and realization

**Carrier.** Take the cyclic reduced-residue graph for the primorial through y. Retain forward neighbor edges whose ordinary length is ≤2B. If a larger edge exists the graph breaks into paths; the largest connected component gives an upper bound for actual prime runs starting above y. The wheel cannot be assumed to supply any finite bound before it breaks.

**Exact reduction.** The first breaking cutoff is S(2B) in Erdős #929: a deleted edge is a covered block of at least 2B integers. This identifies the first useful wheel, not its component lengths. Adding constraints on consecutive gaps splits paths or requires an enlarged marked state, so it can improve length estimates without improving any bound on S.

**Other direction.** Under Dickson, every finite admissible offset pattern occurs as a block of consecutive primes infinitely often. Assign each unselected offset its own auxiliary prime larger than the span before applying the conjecture. An all-prime wheel certificate is therefore an exact local feasibility test, not a tool for proving that an admissible pattern never occurs.

**Periodic shortcut.** If the actual gaps repeat, each fixed phase is one arithmetic progression. The phase must absorb the primorial through its number of large vertices, giving a logarithmic upper bound in the maximum gap at fixed period.

[Proof, quantitative bounds, and finite wheel replay](https://github.com/eliottcassidy2000/math/blob/6d9398c27b8bf2de6b81c82b90d6e44a1b6b20ca/research/prime-runs-jacobsthal-dickson-and-periodic-gap-bounds.md).

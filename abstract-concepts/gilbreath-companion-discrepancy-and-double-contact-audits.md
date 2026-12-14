# Period-free raw-state discrepancy and double contact audits

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/99dbfaa7663a494206975e47e80f280e9f584cf6/research/ramanujan_gilbreath_period_free_state_search_and_double_contact_audits_20261214.md) · [noisy comparison cuts](gilbreath-noisy-read-graph-cuts-and-sparse-verification.md) · [low-contact pin multicover](gilbreath-low-contact-stencil-noisy-pin-multicovers.md)

**Operation.** Across a time interval compare the end r-bit state with the start state transported by the homogeneous companion map. Defects add after transport, so one nonzero defect can be bisected to one contact without knowing the inverse period. A zero terminal state certifies a compact polynomial. On a compact residual, one confirmed positive identifies an on-block. Binary search left and right for opposite adjacent block pairs; preceding zeros witness a first contact, and trailing zeros plus the leading stencil tap witness another.

**Invariant.** Only degree r, not the inverse period, enters the O(r log n) localization reads. At most floor(b/2) true cached positives suffice at any b under the same zero-branch bank. A false cached positive is still charged to an actual lie, once. No need to assume the on-blocks are globally contiguous; two brackets suffice. No prime-contact claim.

**Transfer test.** Check for an observable boundary state and an exact homogeneous transport rule in other archive decoders before replacing periodic clocks with bisection. For the low-contact scan its slope still comes from [Karp's minimum cycle mean](https://www2.eecs.berkeley.edu/Pubs/TechRpts/1977/Archive/ERL-m-77-47.pdf), not from this localization step.

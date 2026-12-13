# Cap-three wall: reset, even contact, and maximal contact

- **Carrier:** a fixed-width difference strip of heights 0 through 3, restarted at literal wall height 1.
- **Mark:** the four-vertex cut chart retains both parent high bits at its anchor and their XOR on the middle edge. The odd-parent mark selects a single-chip case when parities differ.
- **Move:** the leading even region of a wall-zero block narrows by one per tick. An interior odd-pair injection after the opening reset cannot reach that block's wall. Opening reset mismatches and later boundary 2s have disjoint first-arrival windows.
- **Read:** first failure is the earliest reset mismatch, all-even boundary 2, or boundary 3 behind an all-zero prefix. The maximal case follows by exact backward tracing and cannot be an initial-row failure on a globally capped tape started at wall 1.
- **Boundary:** no unproved prime-side cap or late literal height-1 restart is assumed by an application.

[Proof and 124,203 checks](https://github.com/eliottcassidy2000/math/blob/85e5e3a10ece218338f1bb3ea7d497f8657448eb/research/gilbreath_cap_three_reset_exact_first_failure_20261213.md) · [Marked cap-two reset](gilbreath-marked-k4-contact-reset.md).

# Guard veto, terminal kill, and first-hit addresses

**Carrier.** A marked offset set for each placement, a primary filter, and a finite bank of predicate reads. A read does not transfer between these three operations:
1. A wanted offset may veto a choice of composite guard: it collides with the guard on the same residue.
2. A wanted offset may kill a candidate start after a sieve: the translated integer is certified composite.
3. A comparison read may separate two records with different first failed fold depths.

The first two are covers of different universes (marked guard assignments versus surviving starts). The third covers conflicting *pairs*, not individual starts. Only the first operation licenses dropping redundant wanted vetoes from the guard computation; a small bank for the second does not license discarding wanted sites from the preceding sieve.

**Witnesses.** [Four early reads after the 499 sieve](https://github.com/eliottcassidy2000/math/blob/6271807d3d2e9fbbfb790dfc1860b7eee7a4cb76/research/gilbreath-seven-hulls-499-wheel-optimal-terminal-offset-bank.md) shows that all 136 marked residual starts are rejected by offsets 0, 6, 14, 30. The last address and the cardinality are separately sharp. This is an actual-integer finite test. [Three wanted vetoes for the frozen four-hole bank](https://github.com/eliottcassidy2000/math/blob/9d98df2f2a4d4e8c78e26ac4646a1b20a5045de3/research/hardy-gilbreath-split-guard-three-wanted-offsets.md) gives a different, modular-only, address horizon. [Fold comparison banks](first-hit-comparison-mask-intersection.md) explain what changes when the true target is the first failed fold.

**Next test.** Change the *primary* sieve cutoff while holding the terminal read primitive fixed; do not compare cardinalities across different primary survivor lists as though the costs had the same input.

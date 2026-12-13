# Neutral runs: split a capped strip at the first odd mark

**Carrier and lookup:** Gilbreath with fixed zero boundary, capped heights, eventual cycle, neutral-run compression, integer period doubling. Preserve the boundary-first order of the columns and the actual driver values.

- **Cap 2:** the first 1 cuts off the 0/2 bank from the binary bank after a finite transient. Beyond the cut a driver 2 must be incident to 1, so it acts exactly like a zero boundary. Apply independent Pascal clocks to the two banks. For width r the exact longest needed zero-run representative is r+P−2, P the least dyadic power ≥r.
- **Width 4, all integer caps:** if the third column has period four, its adjacent-phase pairs give a marked fold word (A,A−p,C,C−p) with A+C fixed. The competing one- and three-reflection cases each force a zero or negative midpoint if the fourth column tries to double. So the four-column period divides four. Cap 5 needs exactly 12 neutral ticks, not 42.
- **Failure test:** at width six and cap eight, (8,0,0,7,2,0) already has period 16. The cap-two Pascal clock would predict at most eight and is not a general integer law.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/3ff03c1e86f90a8d17f57c87fcaad4829290fb81/research/fermat_gilbreath_neutral_zero_exact_clocks_20261213.md). Compare [generic neutral compression](https://github.com/eliottcassidy2000/math/commit/8ec39b25c9d509793866bd520330cb27512ea6a0) and [the marked binary Pascal period](https://github.com/eliottcassidy2000/math/commit/27122652d0329f3eefaabfe135035b8915b92f1f). This only compresses a known sequence of zero boundary inputs; it cannot assume such a sequence in the prime array.

# The least half-guard cost is a matching on failure runs

This is a closed combinatorial form of [Riemann's three-state minimum](https://github.com/eliottcassidy2000/math/blob/43927d1c3cbd8c37f60e9f44e696f9c04ac32339/research/gilbreath-half-guard-three-state-minimum-by-failure-pattern.md), for prescribed pass/fail words on synthetic odd walls. It does not assert the failures occur on the primes. Costs are in normalized guard units s=(g−1)/2 and include the states after all prescribed folds.

Let F be the number of failed folds. Split the pattern into maximal failure runs. Give each run a stand-alone penalty p: zero for even length, one for odd length at least three, and one for a singleton plus another unit if any pass follows it within the measured word. Give each run a premium c: zero for a singleton, one for odd length at least three, and three for even length. Connect consecutive runs only if their gap is exactly one pass; the edge from run i to run i+1 has weight p_(i+1)−c_i. Ignore nonpositive edges. The least guard cost is exactly
```
F + sum_i p_i − maximum weight of a matching of the run edges.
```

**Proof.** In the three-state machine, a failure entered in state 1 stays at 1, for unit cost per step, and the subsequent pass resets to 0. A failure run entered in state 0 alternates 0→2→0 at its cheapest, with the optional 2→2 bridge. An even run of length L can end at 0 with cost L, or at 2 with cost L+2. An odd run of length at least three costs L+1 to end at either 0 or 2. A singleton costs 2 and must end at 2. These are sharp because no two post-failure zeros can be consecutive; all stated bounds are reached by alternating, with at most one 2→2 bridge.

If the run ends at 2 the next pass costs 1 and leaves state 1. A second pass resets it, so only a one-pass gap can transfer state 1 to the following run. The stand-alone penalties include any unavoidable pass after a singleton. Compared with outputting state 0 after the gap, sending state 1 across a one-pass seam costs the defined premium: zero for a singleton, one for a long odd run, three for an even run. The next run then pays no penalty at all, saving its p, and cannot pass state 1 onward across another gap. Hence transfers form a matching, each with its stated net saving. Conversely choose any such matching and realize its transfers with the listed local paths. This establishes exactness in both directions.

Thus delays of two clean folds separate runs completely, and adjacent one-pass seams do not interact beyond a nearest-neighbor matching. Checks against the three-state recurrence matched every binary word of length at most 17 (262,143 words including the empty word). No prime-side restriction on the pattern is used.

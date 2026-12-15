# Feedback rounds for ordered guards

**Carrier and marks.** A hidden point lies in an ordered list of bands carrying a verdict. A threshold probe is marked by its actual boundary. A transcript assigns each band a Hamming distance, consuming part of a common lie allowance.

**Move and invariant.** Freeze a whole batch, then read its answers. Counts at each cut suffice to update the distances; coalescing cut identities does not. At the last batch, opposite-verdict pairs demand covering intervals: surviving i,j need 2e+1−d_i−d_j copies of cuts between them. Greedy right endpoints are exact. If the task changes to localization, charge same-verdict pairs too. If the probe changes to pooled interval parity or to distinct physical labels, retain those restrictions explicitly rather than importing the thresholds' budget.

**Separating example.** The five-band Gilbreath mod-192 guard with three lies costs 28,16,14,13,12 named reads at one through five feedback rounds. This [exact finite replay](https://github.com/eliottcassidy2000/each-problem/commit/801831a71db475ca7b97b1ae97462bd76f2d97f8) certifies that the fully adaptive price of twelve cannot be realized in four batches. It does not assert a prime-array bound.

**Neighbors.** [Guard before reconstruction](guard-task-quotient-raw-span-two-rows-same-verdict.md); [unequal transcript depths for physical probes](partial-cut-one-lie-asymmetric-kraft.md); [terminal incidence lower bounds for parity probes](cut-code-two-lie-last-three-incidences.md).

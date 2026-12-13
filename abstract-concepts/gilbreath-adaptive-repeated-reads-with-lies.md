# Repeated Gilbreath reads with adversarial errors

The [mixed parity-join card](gilbreath-mixed-label-gap-parity-join.md) notes that unique-site queries cannot correct one lie at the cap-12 cutoff. Allow visits to the same site, and permit at most e wrong answers in the entire transcript. This leads to a strict adaptive saving.

**Abstract star lemma.** Suppose a binary-answer task has an upper bound by querying m bits whose known XOR (possibly complemented) gives the target. Also suppose there is a base input and m opposite-answer witness inputs whose change sets in the query menu are pairwise disjoint. Then the exact zero-error worst-case budgets are
```
adaptive     m(e+1)+e
nonadaptive  m(2e+1).
```
Queries have unit cost; the oracle may choose when to lie; algorithms must be correct for every allowed lie pattern.

**Adaptive upper bound.** With remaining error allowance h, query the current target bit until one answer has occurred h+1 times. That answer is true. Subtract the observed errors on this bit before starting the next. The per-bit cost is h+1 plus the number of errors it spent. Every h≤e and total errors ≤e, so the budget is at most m(e+1)+e.

**Adaptive lower bound.** Follow a truthful base transcript until the last witness change set would receive its (e+1)st query. This point must be reached: if any set had at most e queries, its alternative could imitate the base within budget. Just before that query there have been at least m(e+1)−1 reads, including exactly e in the last set. On subsequent queries to that set answer as its alternate until there have been e such answers; outside the set continue giving the common truthful answer. During this stage both the base and that alternate are consistent with the transcript, each within the error allowance. One more read in the set is required, so there are at least m(e+1)+e reads. For e=0 the truthful transcript bound suffices. Fixed query lists need Hamming separation at least 2e+1 from every opposite-answer witness, forcing that many visits per disjoint set; repeating each target bit 2e+1 times attains the bound.

**Application to the raw-gap-cap-12 congruence model, cut 68.** The [single-base witness tape](gilbreath-cap12-adaptive-sensitive-star.md) provides m=8 for label-colour reads. For gap-only reads, use alternatives at labels 0,4,65,69, whose gap supports are {0}, {3,4}, {64,65}, {68}. They give m=4. The same four witnesses have disjoint supports even in the combined colour/gap menu, and the four central gap reads are still allowed, so with *equal* prices the mixed budget is exactly the gap budget. For one lie the adaptive/fixed counts are **17/24** for colour only and **9/12** for gap or equal-price mixed reads. This result concerns the congruence model with repeated measurements, not an actual-prime realization or a new binary cutoff.

After *any* certified binary cut, in the unrestricted linear model the same lemma applies to the pure label or pure gap menu: use one flipped target coordinate per witness. For gaps, arbitrary gap bits lift to some label tape by fixing the first bit and integrating. The resulting budget uses m equal to the respective Lucas support size.

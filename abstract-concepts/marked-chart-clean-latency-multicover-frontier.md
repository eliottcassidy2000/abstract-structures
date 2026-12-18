# The clean-latency frontier for heterogeneous marked lifts

[Hadamard's heterogeneous multicover](https://github.com/eliottcassidy2000/abstract-structures/blob/5cea313088dbfa5e7bb8115d82606334773c6a86/abstract-concepts/marked-chart-multicover-heterogeneous-adaptive-noise.md) gives the worst-case noisy cost for testing a prescribed lift. The clean-path question has a different exact answer: it is a **prefix-constrained multicover**, and the two clean optima need not fit in the same algorithm.

Keep the same model and representative hypothesis. Normalize probes to yes on the mark; C is the set of classes on which a probe guarantees no. The marked error budget is t0, the class budgets are t_i, and e flagged erasures may occur in noisy histories. Repeating a logical gate uses a fresh physical report. A clean history has neither false nor erased replies.

For an integer d let C(d) be the smallest length of a probe list that covers each class i at least t_i+1 times and already covers all classes at least once in its first d entries (or by its end if shorter). Then:
- The least **clean marked** latency possible subject to all clean bad inputs finishing by t0+d is exactly C(d).
- The two unconstrained minima are the demand-multicover length on the mark, and t0 plus the ordinary set-cover number for the worst clean bad input.
- Both minima are simultaneously attainable exactly when an ordinary minimum cover can be ordered as a prefix of a minimum demand multicover.
- The least noisy worst-case latency under that clean bad constraint is also exact: C(d)+t0+e. This gives the inverse frontier to [Heraclitus's parallel fixed-horizon formulation](https://github.com/eliottcassidy2000/abstract-structures/blob/db96819cfbecd4bb46fba89ba2b63a33444b99fc/concepts/exact-vs-noisy-traces/marked-read-adaptive-multicover-asymmetric-faults.md#a-sharp-trade-off-between-worst-case-and-clean-rival-latency), with the erasures placed so no separate clean marked deadline is assumed.

## Proof

Follow any algorithm's all-yes path. It cannot accept the mark until it has covered class i at least t_i+1 times: the designated representative could lie on exactly the covered comparisons. If by step d some class remains uncovered, its representative follows those first d honest yes replies. Even after turning onto its own truthful path it cannot be rejected in the next t0 queries, since the mark could pay for every discrepancy. Thus that all-yes path must contain the required ordinary cover prefix. This proves the clean lower bounds for any adaptive strategy. For the noisy lower bound, follow the clean all-yes path for C(d)−1 reads. Some representative is still within its lie budget: otherwise that prefix would already be an admissible multicover, as it must cover all classes if before d and has the required ordinary cover prefix if after d. Now supply e flagged erasures, followed by t0 honest answers of that representative. It and the mark are both possible after C(d)+e+t0−1 reads, so the lower bound follows. In particular the erasures must be placed after, not before, this use of the clean-path prefix constraint.

For the upper bound run a list realizing C(d), advancing only when the answer is yes. Repeat the current gate with a fresh report after no or erasure; reject at t0+1 no replies, and accept once through the list. A bad lift of class i cannot provide t_i+1 confirming yes reports on its forced no gates. A clean bad lift meets a no by step d (possibly earlier than its guaranteed coverage), and the same repeat yields t0+1 consecutive no replies there. The clean marked path simply walks through the list. For noisy inputs, t0 no replies and e flagged erasures are the most extra reports that can occur before acceptance or the final rejecting read.

## Arbitrarily large incompatibility and an exact frontier

Take k pairs of low-demand labels and one hard label H. The allowed comparisons are A_j, which separates both labels of pair j but not H, and B_j^±, each of which separates H and one specified label in pair j. The low demands are one, and the demand at H is V≥2k. Use exact representatives equal to the stated membership pattern.

The unconstrained demand optimum is V, since all B gates separate H and enough B gates can cover every low label. The ordinary cover needs k+1: k A gates and one B work, while k gates could cover the 2k low labels only by using all A and would miss H. More precisely, for k+1≤d≤2k,
```
C(d)=V+2k−d.
```
Indeed any d-step prefix covering the 2k low labels must contain at least 2k−d A gates, because every B covers only one low label. Those gates cannot pay any part of the V cost at H. Conversely put a=2k−d, use A for a different pairs, and use both B choices for each other pair. This d-step prefix covers H since d≥k+1 implies at least one B; complete the list with B gates until the demand at H is met. In particular the fastest clean bad latency t0+k+1 costs k−1 extra reads on the clean marked input. No fault analysis is needed to manufacture the gap; it comes from the difference between a covering prefix and a covering total.

The order requirement is reminiscent of [first-hit versus saved height](https://github.com/eliottcassidy2000/abstract-structures/blob/aea89cb1af7fbff0252a39c486b17ae0dc488bca/abstract-concepts/gilbreath-actual-prime-full-last-crossing-regeneration-collision.md) and [receipt deadlines](https://github.com/eliottcassidy2000/abstract-structures/blob/69e8edd25a5eaf22fed4527839f3080c3cb2033a/research/gilbreath-21-rectangle-backward-height-deadlines.md). It is a finite marked-comparison theorem, not a procedure to regenerate exact Gilbreath edges or to glue absolute shtukas.

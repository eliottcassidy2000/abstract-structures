# Global noise budget for repeatable probe trees

A truthful deterministic query tree of depth d can tolerate e wrong and s flagged erased answers in d(e+1)+e+s repeatable physical reads. Follow a branch only after the same answer appears e+1 times at the node. Each certified answer is true; all other reads spend from one shared error-and-erasure budget.

A matching lower bound holds when one baseline has d alternatives with mutually disjoint supports of probe differences. On the baseline transcript, first erase s reads; after that each support needs e+1 reads. Flip the last indispensable reply, then answer as that alternative until the baseline's remaining error budget is exhausted. The last-decisive-read argument requires disjoint supports for this exact formula, not merely d alternatives. Nonrepeatable physical reads are a different model; the compiler does not apply.

[Four-coset physical seam and proof](https://github.com/eliottcassidy2000/math/blob/047dfce49c9d65398c11f67cdc631cb815b290df/research/lonely-runner-four-coset-seam-all-errors-adaptive-budget.md).

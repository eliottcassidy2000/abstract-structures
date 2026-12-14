# Noisy spanning-tree phase registers

A whole tree report is one channel symbol. The fixed worst-case budget for s corrupt and e erased trees is ceil((2s+e+1)n/2), by arboricity with distinct copies and the private-prime single-pair witnesses. Two complete graphs of odd order split into spanning paths and their removed common star.

With one wrong tree, the adaptive optimum is n+1+e: first double-cover all pairs in n successful tree reports, then query one tree containing an edge where the two possible surviving tables differ. A last-report private-prime disagreement shows that n successful queries cannot suffice. With erasures only, retries give ceil(n/2)+e exactly.

[Proof and schedule](https://github.com/eliottcassidy2000/math/blob/eaca37e1d8ce06b81d2a5e32692ebffed154fa1b/research/satake_phase_tree_register_noisy_exact_budgets_20261214.md). This is distinct from independent errors of individual reads within each tree.
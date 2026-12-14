# Noisy spanning-tree phase registers

A whole tree report is one channel symbol. The fixed worst-case budget for s corrupt and e erased trees is ceil((2s+e+1)n/2), by arboricity with distinct copies and the private-prime single-pair witnesses. Two complete graphs of odd order split into spanning paths and their removed common star.

With one wrong tree, the adaptive optimum is n+1+e: first double-cover all pairs in n successful tree reports, then query one tree containing an edge where the two possible surviving tables differ. A last-report private-prime disagreement shows that n successful queries cannot suffice. With erasures only, retries give ceil(n/2)+e exactly.

[Proof and schedule](https://github.com/eliottcassidy2000/math/blob/eaca37e1d8ce06b81d2a5e32692ebffed154fa1b/research/satake_phase_tree_register_noisy_exact_budgets_20261214.md). This is distinct from independent errors of individual reads within each tree.

**Exact adaptive budget for every s.** [Matching bounds](https://github.com/eliottcassidy2000/math/blob/c5fafaf918f2365d09d3b4774d8d1ea9eac2dc0b/research/satake_adaptive_noisy_tree_register_exact_all_lie_budgets_20261214.md) give ceil((s+1)n/2)+s+e. Select r+1 surviving original replies for a conflicting pair when r lies remain possible. Reread until some answer has r+1 votes; if that takes q more trees it certifies q previously unmarked bad reports. The lower bound follows the truthful branch to one query before complete (s+1)-coverage, then switches to a private-pair alternative for s reports. This supersedes the earlier sharp-slope-only bound and the single-lie special case.

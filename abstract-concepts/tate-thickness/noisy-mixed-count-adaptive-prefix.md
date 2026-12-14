# Adaptive noisy mixed-count prefixes

**Carrier:** the unknown common-prefix address in the mixed cyclic Tate count experiment. **Read:** choose a center and report common-prefix length (not a Legendre sign). **Mark:** each surviving candidate retains its own lie allowance. **Move:** charge one token to every candidate contradicted by a reply. **Defect:** a query inside a sibling block singles out one child but does not split all other children. **Composition:** before exposing the last digit, the adversary can force one excluded child per query while leaving the whole suffix and the lie budget intact.

For d≥2 feasible last-digit candidates with remaining budgets b_i, the exact query budget is sum(b_i+1)−1. At depth L over q symbols this proves a lower bound (q−1)L+qs with s lies; announced erasures add exactly one query each. In the q=5,L=2 level-625 case, finite minimax matches the bound: 8 clean, 9 with one erasure, 13 with one lie, 14 with both, versus 20,25,45,50 for fixed banks. The general noisy multi-digit sharp upper remains open in this note.

[Proof and runnable replay](https://github.com/eliottcassidy2000/math/commit/d9a1bb06e96023018875a9decd29f1e5560ca30d) · [Fixed multicover](https://github.com/eliottcassidy2000/abstract-structures/commit/a86554af04ed20131f045e73eb45d50ff3462e89) · [Residue-tree precision](../../concepts/residue-tree-precision/README.md).

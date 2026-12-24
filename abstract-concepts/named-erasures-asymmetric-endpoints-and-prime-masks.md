# Named erasures, asymmetric endpoints, and prime masks

Archive transfer card S6141–6145, passes206–210.

| Model | Exact transferable move | Boundary |
|---|---|---|
| Contracted perfect matching in degree57 | [S6141](https://github.com/eliottcassidy2000/each-problem/commit/33edac53e77d81033f1f3d43d949ae77ad674670): discard entire impossible hidden pairs before bounding missing routes; full row radius56 | conditional on valid Moore input; t57 |
| Induced long cycles | [S6142](https://github.com/eliottcassidy2000/each-problem/commit/109a41320fa10f8aeaac931754f9c5f722409929): asymmetric 19+20 endpoints, 10-core with required 19-site, 915 deletions and 71 cycles | conditional Moore; next 923 deletion |
| Projective half-coloring | [S6143](https://github.com/eliottcassidy2000/each-problem/commit/944ebc4d602e3170432588027edb844ee317d25a): local plane parity inverse, global plane variance, ≥196 odd lines and ≥436 unbalanced | actual PG(3,7), not arbitrary Steiner design |
| Quadratic rational orbit | [S6144](https://github.com/eliottcassidy2000/each-problem/commit/99ca5312fccb79806a41f2b4b89e6a5bae9b3b06): 52-prime screen preserves each cycle and its multiplier; 13 candidate periods for budgets≤20 | necessary arithmetic mask, no lifts |
| Ordered-root seam | [S6145](https://github.com/eliottcassidy2000/each-problem/commit/322c7f63ef7865c1aa09605e01934a2de7a403af): h+2^j R−1[j=0]e, distance-q bank of 2q+1 reads | universal linear model lower bound, actual profiles upper bound |

Use the first two as a paired method: isolate routes known impossible by local incidence, then spend the saved capacity on the actual missing slot. The third shows how a local inverse can sharpen a coarser global moment. The fourth and fifth demonstrate distinct local versus actual readouts. Never identify a finite-prime mask with an orbit, or an exterior profile with internal-edit behavior.

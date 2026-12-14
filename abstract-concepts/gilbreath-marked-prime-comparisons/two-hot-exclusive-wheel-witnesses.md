# Four indispensable residue tests for two hot gaps

Use normalized gaps g, physical increments 2(g+1), cool digits 0–3 and hot digits 4–6. In a cone with at most two hot sites, the wheel through 17 forces a binary apex by depth 27. The hereditary replay starts at four and grows a bad parent at either end; this is the same census rule as the [cap-four certificate](https://github.com/eliottcassidy2000/math/commit/c9b8cf13157e2bbf99fb05b49821b1f6cc841da8), with a hot-count register. Keeping both spring sizes rather than just the final digit count matters: a genuine child may have added one of its hot sites in the last step.

For this depth-27 target, each of 7, 11, 13 and 17 is needed even if arbitrarily many other primes are allowed. Each literal 28-digit word below has two hot sites and apex 2, and exhausts only its indicated prime. There are 29 occupied-offset slots, so tests through 29 suffice.

| Sole exhausted prime | Word |
|---:|---|
|7|`3120212013210101610153210120`|
|11|`0543210123210212310123213123`|
|13|`2212310123213123221231010543`|
|17|`0123101232102123210161253212`|

The boards were found by an independent omission search, retaining both antidiagonals. Omitting the four primes in order gives 2140, 24, 18 and 2 bad words at depth 27 under every other prime test. In particular, the six-prime wheel through 17 cannot be shortened by trading any of these factors for larger ones. The cases of 3 and 5 remain separate. These are congruence certificates, not successive-prime realizations or an all-order result.

For direct replay, convert each word into the partial sums starting at zero and incrementing by 2(g+1), check coverage modulo [2,3,5,7,11,13,17,19,23,29], and iterate ordinary integer absolute differences to the apex.

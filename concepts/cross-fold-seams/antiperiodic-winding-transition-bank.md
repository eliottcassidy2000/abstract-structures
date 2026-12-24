# Antiperiodic winding transition bank

Aliases: sheet-change word, winding-two double cover, marked circular boundary.

Carrier: named support x_i in an odd cyclic interval tournament of modulus n=2m+1. Choose one lift of each site in the double cover. Global sheet flip is the only quotient; boundary changes have odd parity.

Operation: for consecutive changes j<h, the expanded run has span x_h−x_{j−1}; require ≤m. This proves the directed cycle closes without repeating physical sites. Count odd change sets using a two-parity sliding recurrence; O(k²) arithmetic. Full n support has 2^(2m)−n·2^m+n such cycles (m≥2).

Preserves: named support, physical gaps, seam winding, cycle multiplicity. Forgets: higher winding cycles; no conclusion about arbitrary tournaments or Collatz trajectories. A single gap test only gives existence and cannot substitute for the odd transition bank.

Provenance: [proof and replay](https://github.com/eliottcassidy2000/each-problem/commit/dfd37bdc34a43868ce4824fb72bc3d565dfdc32f); general winding [first/last register](https://github.com/eliottcassidy2000/each-problem/commit/01189a9abdf562eb1aa3f7a51ea92769740bb204); subsequent [all-winding antipodal transfer](https://github.com/eliottcassidy2000/each-problem/commit/76edf5191b365966ef9b2f5aec8ad2a413cd2bc8).

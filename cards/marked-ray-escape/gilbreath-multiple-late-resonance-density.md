# More late resonances improve the prime reference-defect floor

Extend the [two-resonance local moat](https://github.com/eliottcassidy2000/math/blob/80613168d45c6ad32e1c1ce2b52ceb75856f245e/research/gilbreath_local_late_resonance_defect_moat_and_density_20261214.md). For fixed m≥2 prescribe any chart of constant or alternating reference signs on 2m comparisons. Some prefix r≤2m has at least m resonances: among its 2m+1 cumulative phase bits one class appears at least m+1 times, so end at the last occurrence of that class. Call a reference mismatch late when its row is at or after the m-th resonance from that prefix's end.

With P positive outputs, input mass U and D late defects,
```
                         P^m ≪_m U (D+1)^(m−1).
```
At a positive site without a nearby late defect, every early error still carries at least m subsequent resonances. In the cited proof the calibrated cell contributes q^k, and all early errors and input terms contribute at most C_m q^(k−m) times the local input mass. A defect-free interior cell therefore needs input mass at least q^m/C_m. Each input contributes to at most O_m(q) such intervals, and boundary/late-defect neighborhoods remove O_m(q(D+1)) candidate outputs. This gives P≪_m U/q^(m−1)+q(D+1). Optimize q near (U/(D+1))^(1/m) if that is at least one, otherwise use P≪_m U.

For actual odd primes in (X,2X] and fixed starting row h, the [single-output literal-zero sieve](https://github.com/eliottcassidy2000/math/blob/283effad212caf607bceb704153684786978caa8/research/weil_gilbreath_fixed_depth_uniform_large_modulus_divisibility_sieve_20261214.md) gives P≫X/log X at every possible fixed terminal row, and U≪_h X. Thus
```
                D ≫_(m,h) (X/log X)/(log X)^(1/(m−1)).
```
This improves the log-loss exponent from 1 to 1/(m−1) while testing 2m rows. At growing h the deterministic theorem still holds with U≪(h+1)X, but positivity density must be separately supplied: rarity of consecutive zero runs does not imply rarity of isolated zeros. Nor is the estimate uniform in m. This concerns mismatches to a selected chart somewhere in a band, not an actual sign defect at the specified wall.

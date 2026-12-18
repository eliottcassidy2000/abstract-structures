# The marked rotation has a cubic, not quadratic, near-ceiling tail

Use the **positive four-gap** high-plateau wheel of the [phase census](https://github.com/eliottcassidy2000/math/blob/6cce80ce9601d670cececb0aef21400c4e28b53b/research/littlewood-gilbreath-positive-four-gap-phase-distribution.md), at an odd prime p for which the period advance is a unit. In addition to the two independent shape residues, independently choose a start residue modulo p at one fixed phase modulo four. Let L=3p−4−s, with 0≤s≤p−2. Of the p³ marked choices, exactly F(s) permit L half-gaps, where
```
F(2k)   = (k+1)(k+2)(2k+3)/6
F(2k+1) = (k+1)(k+2)(k+3)/3.
```
This is for any one of the four starting phases, with the period advance fixed. At the exact ceiling there is only **one** choice out of p³, even though four shape choices out of p² work if one can select the rotation afterward. In a regime 1≪s≪p the marked tail is asymptotic to (s/p)³/24.

## Exact count

Normalize the four forbidden indices as f_0=0 and f_j≡j mod 4 on the 4p-clock, with f_1+f_3−f_2≡2p mod 4p. A separation g between adjacent forbidden indices has exactly (g−L−1)_+ possible starts for L gaps: the start and all L following endpoints must lie strictly between the hits. In the near-ceiling range only the unique long separation can contribute. The source census gives g=3p−2−2r on 4(r+1) phase configurations, for the relevant r≥0. Its weight is (s+1−2r)_+. Therefore the count allowing all four starting phases is
```
4 Σ_{r=0}^{⌊s/2⌋} (r+1)(s+1−2r).
```
Reanchoring at hit d and renaming labels j↦j−d rotates the start phase by −d. The half-period relation is preserved (its sign may reverse, which fixes 2p mod 4p), and the forbidden indices' mutual distances do not change. This gives bijections among starting phases and divides the count by four. At a fixed phase, start indices mod p biject with actual starting residues mod p because the period advance is a unit. The elementary sum is F. Replayed by direct enumeration for 312 (p,s) choices through p=47. For p=11 the counts for s=0,…,4 are 1,2,5,8,14 per starting phase.

## Compatibility on more than one wheel

Fix the same physical starting phase and choose a finite bank of odd primes at which the common advance is a unit. If all the slack values s_p=3p−4−L are in the stated range, CRT gives exactly ∏_p F(s_p) favorable shape-and-start classes out of ∏_p p³. This counts the shape parameters and the starting residue; it is not the count for one predetermined integer tape. The key is fixing the phase before multiplying rather than taking a separately best rotation at each prime. This is a wheel count, not a result about simultaneous primality or the Gilbreath wall at 2.

### Three archive pulls

- [Square-sum endpoints at 8 and 9](https://github.com/eliottcassidy2000/math/blob/59ba09fcaeb900e2937bd36ccdd79c2bbf0ebc19/05-knowledge/results/squaresum_15_endpoints_and_343_phase_lift_20261209.md): a missing vertex and a fixed point have the same-looking reduced phase but carry different physical endpoint obligations. Here a marked start makes an extra endpoint obligatory on the wheel.
- [Marked-spine first passage](https://github.com/eliottcassidy2000/math/blob/59ba09fcaeb900e2937bd36ccdd79c2bbf0ebc19/research/heraclitus-project03-marked-spine-exact-residual-first-passage.md): a location-sampled clock weights by available mass. Here the corresponding exact weighting is the number g−L−1 of starts, not just the indicator that a big gap exists.
- [Rule 30 rim placement](https://github.com/eliottcassidy2000/math/blob/59ba09fcaeb900e2937bd36ccdd79c2bbf0ebc19/05-knowledge/results/lagrange_rule30_traveling_rim_parity_and_replicated_clock_survival_20261212.md): identical coarse block data do not force the same survival. This calculation quantifies that loss for one explicit four-gap wheel.

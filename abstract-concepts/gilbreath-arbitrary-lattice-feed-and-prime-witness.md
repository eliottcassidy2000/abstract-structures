# Width-two Gilbreath blindness with arbitrary lattice feed

This extends the [constant-feed width-two result](https://github.com/eliottcassidy2000/abstract-structures/blob/47d37ce0ad208ab33827f234ff589d35b0f12a3a/abstract-concepts/gilbreath-width-two-prime-probe-blindness-all-finite-horizons.md). No claim about the row anchored at prime 2 is made.

For a front x, appending h produces (y_0,…,y_w) with y_0=h and y_(j+1)=|y_j−x_j|. Start with (H,a) and (H,b), 2≤a<b≤H−2 and a≡b (mod m). After *any* sequence of positive half-gaps in H Z:

1. The two fronts have an identical prefix in H Z, and the terminal values differ by the original b−a in magnitude. They lie in the same open interval between successive multiples of H, at distance ≥2 from H Z, and agree modulo m. The full named mod-m row and ≥2 hot mask agree. No general equality of maxima is needed.
2. Every probe in H Z yields the same first-cooling report (first old height ≥2 whose successor is ≤1). Any cooling before the terminal comes from the identical prefix; the terminal cannot cool, since its distance to the lattice is ≥2.
3. More generally, if the initial terminal values lie at distance ≥D≥2 from H Z, all probes with distance ≤D−2 from H Z agree. The prefix folds preserve distance to H Z for any input; the final absolute difference is at least two by the triangle inequality for distance to H Z.

Proof: folds against multiples preserve the prefix lattice for a lattice append. The last operation on both terminals is t↦|qH−t| for the same q. On the common open lattice interval that operation is a single isometry, preserving the interval condition, distance, separation and congruence (the sign is common). This is the induction, and proves the subsequent probe claims. Appends need not be periodic or bounded.

For arbitrary finite feeds and palette size, consecutive-prime realization of even the **full prime-probe** blindness is conditional on Dickson. The initial half-gaps of each rail are (H+a,H) and the later ones are the desired multiples of H; true marked future positions are lattice probes. All separators at a fixed stage have bounded h: for h exceeding the sum of the common prefix and the greatest terminal plus one, the probe never cools. Assign an auxiliary prime divisor to each unmarked interior offset and each separator, putting the rails in disjoint translated intervals. Before assigning guards, scale by a common product of all primes up to the number of marked positions, and by m if desired. The initial and updated heights scale by the same factor and retain the lattice property. Choose the overall translation to avoid small primes at the marked positions, and use guards larger than the entire template diameter (and distinct). The tuple of marked positions is admissible, and Dickson supplies arbitrarily late genuine copies. This concerns finite windows only.

## Nonconstant genuine prime witness

Trial division certifies consecutiveness in both rows:
```
16435649  16435669  16435681  16435693  16435717
  712093    712109    712121    712133    712157
```
At the third prime the two fronts are (6,4) and (6,2); the shared feed is (6,12), not constant. Subsequent fronts are (6,0,4)/(6,0,2) and (12,6,6,2)/(12,6,6,4). The exact separating half-distances in the first two states are 1,2,4,8,10,11; in the third state they are 2,4,8,10,14,16,20,22,26,28,29. Enumerate up to the sum cutoff in the preceding paragraph to reproduce the separator lists. For each rail and stage, divisors of p+2h in the respective order are:
```
upper 0: 3 5 3 1723 3 19
upper 1: 3 1723 3 547 3 5
upper 2: 29 3 37 3 5 3 13 3 7 3 5
lower 0: 43 3 11 3 379 3
lower 1: 5 3 379 3 13 3
lower 2: 3 5 3 19 3 59 3 7 3 37 3
```
Every genuine prime launch therefore gives the same first-cooling report at these three states. This is one checked pair, not an actual-prime assertion at all horizons. The third-step apex remains distinct, and the anchor at 2 is not represented.

## Archive lenses

- [Periodic GCD-normalized dynamic programming](https://github.com/eliottcassidy2000/math/blob/d2a2deeb37457ec6277de33f0bd48df27598a8b0/04-computation/a000568_int_v2.py): extract the lattice scale but keep the residual coordinate. Normalizing by H without retaining the within-interval displacement would lose the exact terminal distinction.
- [Moving sawtooth support law](https://github.com/eliottcassidy2000/math/blob/64337c194b3ad7912d9b337941201febe2e15e0e/04-computation/exact_support_triple_sawtooth_codex_S51.py): retain which side of a folding discontinuity a coordinate inhabits. The terminal reflection uses one common branch precisely because both values are in the same open lattice interval.
- [Metagraph bucket obstruction audit](https://github.com/eliottcassidy2000/math/blob/12aa833cda046efd540f9a2f0bf2d05a0aa318df/05-knowledge/results/metagraph_bucket_obstruction_20261023/AUDIT.md): matching observable margins is not the same as matching a lift. Here the two explicitly different terminal heights lie in one observation fiber; no tournament claim is transferred.

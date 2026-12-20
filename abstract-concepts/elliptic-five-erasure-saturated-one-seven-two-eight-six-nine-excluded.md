# The saturated (one seven, two eights, six nines) 26-lane profile is impossible

Consider the binary nine-name Frobenius trace observation model. A 26-lane bank resisting five erasures requires distance at least six outside every named row. This is a finite combinatorial question, not a rank statement. The [27-lane witness](https://github.com/eliottcassidy2000/math/blob/857b1ab72aa145ddc8904932042fdaf51f3dbecb/research/hardy-elliptic-four-five-erasure-transitive-twenty-seven.md) and the [25-lane obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/2a7d5071b062648b57957badcf37360c40e7ecde/abstract-concepts/elliptic-five-erasure-25-parity-gram-obstruction.md) are unchanged.

[The maximum-weight QR argument](https://github.com/eliottcassidy2000/math/blob/a1aa17ebc5cb826f8f7489f007ee1a61ffad8cdf/research/elliptic-five-erasure-26-qr-maximum-weight-incidence.md) forces this profile to have four load-two, nineteen load-three and three load-four columns. There are no singleton columns. Fix the seven-row R. It meets any of the eight other named rows in at most one site: restrict R outside that other row and use its minimum weight six. Hence the sum of d−1 over its seven sites, where d is the column load, is at most eight. At most four sites have load two, and every remaining site contributes at least two. It would therefore contribute at least 4+2·3=10, a contradiction. No QR lift enumeration is needed beyond the cited histogram.

## General local bound

With a weight-seven rows, n₁ singleton columns and n₂ load-two columns, sum the same argument over the seven-rows. A seven-row containing s private sites needs at least 6−2s load-two sites; it sees at most eight shared incidences as above. Every load-two column counts at most once unless both its names are seven-rows. At most C(a,2) columns are of that double-counted type, because each pair of names can share at most one site. Therefore

```
6a ≤ 2n₁+n₂+C(a,2).
```

This also subsumes the [two-seven obstruction](https://github.com/eliottcassidy2000/math/blob/25c99a6b19293b94ac9c92221380a5dce01b789e/research/euler-elliptic-five-erasure-two-mixed-26-profiles-excluded.md). For a single seven, the four remaining necessary histograms with one eight and seven nines, after applying this rule and the maximum-weight QR bound, are (0,6,14,6), (0,6,15,4,1), (0,7,12,7), (1,4,15,6) in ascending load. In the first two, all six load-two sites lie on the seven-row and its seventh site has load three. In the fourth, all four load-two sites and the singleton lie on the seven-row, and the other two sites have load three. In the third, at most one load-two site avoids the seven-row. These statements are necessary only; the unrestricted minimum is still 26 or 27.

Replay for the histogram filter: recurse over n_d≥0, d=1,…,9, with total 26, first moment 78 and pair moment ≤36+C(8,2)+C(7,2). Keep odd total O≤20 from the QR bound and 2n₁+n₂≥6. No binary row placements are assumed when enumerating loads.

## Archive transfers

- [Toothpick/chirality parity](https://github.com/eliottcassidy2000/math/blob/e4a5f86d363681e49bbc0bcec921c9142142003b/07-reflections/chirality-toothpicks-and-why-tournament-counts-are-even-one-lefschetz-parity-boxeph-S213.md): the odd-load observable counts rows modulo two, like a reversal count that forgets free pairs. Taking the local load-two ledger instead supplies the information the QR parity check lost.
- [Octahedral packet currents](https://github.com/eliottcassidy2000/math/blob/edae46eb836e4e071fc00d326a7b04a2e3243647/07-reflections/lrc14-octahedral-current-realizability-codex-s103.md): a global packet sum does not determine what passes a named vertex. Here counting incidences on the seven-row gives the decisive local excess 10>8.
- [Logistic-map symbolic-dynamics scan](https://github.com/eliottcassidy2000/math/blob/68d2c085f67b6edc82e342765402b9922f3b2baa/04-computation/dynamics_chaos_23.py): distinguish the histogram of visits from the named itinerary. Concretely, the load-histogram move (1,−3,3,−1) on degrees 1–4 preserves count, load and pair moments, but changes 2n₁+n₂. An aggregate-only test cannot reconstruct this port budget.

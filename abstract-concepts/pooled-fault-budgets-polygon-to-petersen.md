# Pooled fault budgets: polygon, Petersen, label rigidity

A cycle cover can serve as two witnesses per hidden scale. A third distinct witness lets one correct one report error. In a cubic graph the extra witness can be shared across scales, unlike the private third witness on an isolated polygon. The all-zero transcript charges two hits per scale; switching its last reply charges the remaining endpoint witnesses. In the one-class pooled model this is a sharp adaptive G+2 bound.

**Additional obstruction.** With one incidence-local report on each Petersen edge, every robust labeling for opposite break classes has a constant A-degree. The reason is cross-class distance for nonadjacent pairs and connectivity of the complement graph. Opposite endpoint labels on a shared edge are then impossible. A monochromatic labeling takes 12 adaptive reads; the other robust labelings split a matching and the two-cycle factor and take 15. The same carrier and fixed report count do not fix feedback complexity.

[Proof and physical-bit circuit](https://github.com/eliottcassidy2000/math/blob/4d0aa98ba11b1eaef747c7b7b52d033c21807b00/research/collatz-pentagon-petersen-pooled-one-fault-read-budgets.md). The circuit spends no raw input twice but changes what counts as a report. One error on a pool after evaluation is not the same as one failed central cell or separately purchased raw-bit queries.

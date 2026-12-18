# All five optimal six-mark clean bank shapes have integral inverses

The [five six-mark clean graph shapes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c35d77316becdbab29c157fe3614af84c9d6f50e/sources/littlewood-split-witt-six-name-clean-and-erasure-bank-orbits.md) do not merely have full rank over Q. Each contains a unimodular basis of nine scalar measurements. This distinction matters for dyadic coefficients: the full measurement array still misses a separate A/2A vertex-gauge class, but it misses **nothing else**, even in any one of these five minimal banks.

## Normalization that does not divide by two

Use any abelian coefficient group A and symmetric pair weights W_ij. The two reports on an ordered quartet are differences between its three paired sums; only addition and subtraction are needed. Fix reference 6 and write x_ij=W_ij−W_i6−W_j6 for i,j<6. In these coordinates the effective bracket table is x on nonanchor edges and zero on the star at 6. Adding one constant to all x_ij does not change any report: each paired sum in a quartet uses the same number of nonanchor edges. Set y_ij=x_ij−x_12. This is defined even at 2 and does not assert that subtracting x_12 is a true vertex gauge.

Columns below are pairs 13,14,15,23,24,25,34,35,45 in that order. Sort the five complementary edges lexicographically. For each retained quartet a<b<c<d take rows (ac+bd)−(ab+cd), then (ad+bc)−(ab+cd), using zero for any term on the reference star and for 12. The indicated deletion from the ten-row matrix gives the displayed nine-row determinant, by ordinary integer elimination:
```
Complement edges      Scalar row deleted (1-based)     determinant
12 15 23 24 34                    1                        1
12 13 16 25 34                    1                       -1
13 14 16 25 34                    2                        1
14 15 23 25 34                    1                        1
14 16 23 25 34                    1                        1
```
This is a compact certificate: each row has the two displayed positive and two displayed negative edge slots, with the named zero slots removed. Integer inverses recover every y_ij even with coefficients in Z/2^m. Relabeling may change the normalization, not the conclusion: changing reference and zero slot induces an integer automorphism on the normalized quotient, and reordering a quartet changes its two reports by an invertible integer matrix.

## The surviving bit is gauge torsion, not a missing quartet

A table with all y=0 has W_ij=W_i6+W_j6+c for i,j<6. It is a vertex gauge W_ij=u_i+u_j iff the equation 2u_6=−c has a solution. Thus the kernel of the report on pair tables **modulo actual vertex gauges** is exactly A/2A, independent of how many extra quartets are read. The quotient splits via the chosen normalization: give the star and edge 12 value zero, and place the desired y on the other edges. This argument works for the full quartet family with any number of names at least four: quartets through the reference say that all three x on each triangle are equal when the reports vanish, which forces all x equal. For A=Z/2^m, the invisible class is represented by all nonanchor edges equal to 1 and the reference star equal to 0; for an odd-primary group it is absent. For W a table of integral bracket valuations, this argument separates the integral gauge invariant from the recovered named quartet data; it does not assert that arbitrary tables arise from rational points.

This combines [the signed tree code](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4f0480e1b501ea4f64167bb6ab7d5e00bcf9f992/sources/split-witt-full-quartet-register-exact-fault-distance.md), [the same-sign dyadic lift with E8](https://github.com/eliottcassidy2000/abstract-structures/blob/cf9e52e7843120c769b1808b9f52f72409892f16/abstract-concepts/kummer-e8-canonical-zero-edit-marked-lift.md), and [the split between local coherence and pressure periods](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/nemenyi-pentagon-global-pressure-and-scale-monodromy.md). The lesson is precise: a basis for all available local measurements need not eliminate an independent integral gauge obstruction. No general arithmetic gluing follows.

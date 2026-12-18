# A cross-chart dictator toggle can force another toggle

The [three-prime ternary comparison theorem](https://github.com/eliottcassidy2000/math/blob/662aa540b5d2a96aab75e5c5f67a7d771828a774/research/pollock-three-prime-ternary-half-banks-and-comparison-tournaments.md) classifies a single magnitude chart. The [four-cycle test](https://github.com/eliottcassidy2000/math/blob/2d5b082a9b049910d671f6089cf2e3583de916ea/research/pollock-three-factor-sentinel-cube-four-slot-tournament-test.md) handles arbitrary majority banks, but adding dictators creates cross-chart constraints even when the comparison graph is acyclic. Here is an exact family, extending the [two-factor Ferrers nesting rule](https://github.com/eliottcassidy2000/math/blob/eb9695ce7a61099dfc1a9e7c055d1b3cf7d9d8af/research/pollock-zero-target-half-density-ferrers-crt-classification.md) from comparison orientation to chart choice.

## Family and result

Keep many magnitudes A in the first factor, and exactly one magnitude each, b and c, in the other two factors, with all zero axes present. This can be a subdomain of a full CRT product or be extended to a full bank by giving unused magnitudes higher priority, as below. Each magnitude has independent preferred sign, encoded positive. Set c→b and c→a for all a. Partition A into H and L, with a→b for a in H and b→a for a in L. There are no comparisons among the A magnitudes. This preference graph is acyclic, in the order c,H,b,L.

Start with the majority bank: admit positive sign tally, exclude negative tally, and resolve zero-tally ties by the indicated comparisons. For each a independently, one can change that chart from majority to dictator at c by replacing
`a+b−c` with `d_a=−a−b+c`.
Here the letters stand for positive unit vectors indexed by magnitudes, not their numerical residue values. All other choices remain fixed. If T is the set of toggled magnitudes, the resulting maximum half-bank avoids four simultaneous zero first and cubic sums **iff**
`T intersect H is empty, or L is contained in T`.

Thus the exact number of safe choices for this fixed orientation is `2^|L|+2^|H|−1`. The toggles are order ideals of the height-two poset in which every element of L is below every element of H. Neither a directed-four-cycle test nor checking each chart alone detects this constraint.

## Proof

For four slots the cubic identity forces exact opposite pairing in each factor, i.e. the magnitude vectors sum to zero. The preference graph is acyclic, so four labels with zero tally cannot balance. Any new zero sum must use a negative-tally label d_a. There cannot be three or four occurrences of such labels, since all have c positive. If there are two, the other two must each have c negative and b positive, and each must have a positive A entry to balance both A terms. The two completing labels are therefore precisely the inverses of the two d labels, including multiplicity. They were removed.

With one d_a there must be one tally-one label and two zero-tally comparison arcs. The arcs never have c negative, so the tally-one label has c negative, necessarily of the form a′+b−c. It is admitted exactly when a′ is untoggled and in particular a′≠a. The arc vectors must sum to a−a′. Two oriented edges with that net incidence form a length-two path from a to a′. It cannot go through c (no arc enters c) and therefore runs a→b→a′. This exists exactly when a is in H and a′ is in L. Conversely such a path gives the explicit four-slot witness
`(−a−b+c), (a′+b−c), (a−b), (b−a′)`.
Each magnitude cancels, so the witness is valid at every prime power by choosing literal opposite lifts.

For a full residue product, include every unused magnitude as a marked priority coordinate. If any priority coordinate occurs in a label, admit the label exactly when its highest such coordinate is positive. A zero-summing four-tuple cannot use any priority coordinates: the highest one present would have only positive signs. Hence the same necessary and sufficient condition holds for these full banks, not just the subdomain.

## In this family the four-slot test is already an all-length balance test

Every safe choice has a strict linear separator on the magnitude vectors. Take b's weight to be 1 and write c's weight as 1+λ. The chart toggles exactly when a's weight is less than λ. When no H toggles, choose λ=1/2; give untoggled H weight 5/4, toggled L weight 1/4, and untoggled L weight 3/4. When some H toggle, all L toggle by the theorem: choose λ=3/2 and give toggled H, untoggled H, and L weights 5/4, 7/4, and 1/2 respectively. In both cases the weights give the required comparisons; when a's weight exceeds λ, the three weights satisfy all strict triangle inequalities, so the full-support rule is majority. Add successively dominant weights for the priority coordinates if used.

Thus four-slot avoidance in this family is equivalent to strict positive-halfspace separation and to avoidance of sign-balanced zero sums of every positive length. For arities beyond four, balancing every signed magnitude is not necessarily equivalent to vanishing of the first and third moments: this conclusion only excludes the sign-balanced witnesses.

## Smallest visible repair

With one a in H and one a′ in L, neither toggle, only a′, and both toggles are safe. Only a fails. Turning on a second dictator really repairs the first (it removes a′+b−c); this is not monotonicity under adding labels, because a toggle simultaneously removes its opposite. It also explains why a bank of individually valid local charts need not glue even over an acyclic comparison graph.

Carrier: magnitude-signed ternary charts. Marks: the two named intermediate axes and which local cube is a dictator. Move: flip one antipodal pair. Read: a directed length-two path coupled to the surviving complementary label. Scope: exact zero-target CRT family, not integer-size Pollock coverage.

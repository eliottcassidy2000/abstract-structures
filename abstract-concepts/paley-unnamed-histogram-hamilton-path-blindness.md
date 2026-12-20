# The unnamed Paley histogram forgets the Hamilton-path count modulo 8

Use Riemann's [five-vertex collision](https://github.com/eliottcassidy2000/math/blob/9d9209dc21b9daa240c6275e2f21be355d3689d8/research/riemann-paley-unnamed-histogram-five-vertex-collision.md) in the Paley tournament on F₁₁. Orient x→y when y−x is a nonzero square. Let A={0,±1,±2} and B={0,±1,±3}. Their complete unnamed shift histograms are both (0,2,5,3,1,0), and their induced scores are both (1,2,2,2,3). But
```
support   Hamilton paths    mod 4    mod 8
A               11             3       3
B               15             3       7
```
Thus the histogram preserves the score dictionary but loses even the next Hamilton-count bit after mod 4. This does not disprove Chan–Pak: it is a failure of this particular readout to determine its underlying statistic.

The full deletion-card score spectra separate them too. Among the five four-vertex deletions, A has one transitive card (0123) and four cards of type 1122; B instead has one 0222 card, one 1113 card, and three 1122 cards. This is a second structural witness that does not require counting paths.

The collision is minimal both in ambient Paley tournament prime and in support size. For p=3 and p=7 every two reflection-centered supports of the same size are related by a square multiplier: square multipliers cycle the nonzero pairs {±x}, and there are at most three such pairs. For size at most four the score multiset identifies the tournament isomorphism class, independently of p, and the [histogram recovers those scores on a centered support](https://github.com/eliottcassidy2000/abstract-structures/blob/6349f53a6c9d773ab4b8d89c8fba0973de29d0b7/abstract-concepts/paley-ramp-unnamed-histogram-decodes-tournament-scores.md).

An exact scan of all 64 centered supports at p=11 gives just one histogram with more than one Hamilton count. It contains all ten supports with center present and exactly two nonzero pairs. Five have count 11 and five have count 15; the two sets of five are the two square-multiplier orbits of two-element subsets of the five nonzero pairs. Use the standard path recurrence: initialize one path at each singleton, and extend a path ending at x to an unused y only when x→y. Summing the full-set entries gives the counts above. No prime-run or elliptic-rank inference follows.
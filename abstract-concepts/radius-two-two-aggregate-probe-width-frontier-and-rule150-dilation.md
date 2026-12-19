# Two aggregate reflection probes: exact seed-span frontier

The [one-read and three-read baselines](https://github.com/eliottcassidy2000/abstract-structures/blob/a513d6549bf8589d44a5b800870167bb8251895f/abstract-concepts/radius-two-reflection-one-population-read-minimum-span-147.md) are 147 sites and five sites, respectively, for deciding whether a radius-two Boolean rule always has the same total population as its mirror. Here a read is the exact signed population difference on one chosen finite seed. **Two reads reduce the longest span to 16**. The minimum sum of spans is **28**, using spans 12 and 16. These are nonadaptive probes; inference from an all-zero transcript shows adaptivity cannot reduce the same worst-case bounds: its tested seed pair on that transcript must already rule out every nonconservative rule, since every conservative rule gives all zeros.

Let a≤b be the two occupied spans. The complete set of componentwise minimal feasible pairs is:

| a | b | One shortest-side seed | One longest-side seed |
| --: | --: | --- | --- |
| 12 | 16 | `101110010111` | `1011001011001011` |
| 11 | 18 | `10011010011` | `101100010110010111` |
| 10 | 19 | `1011001011` | `1011100101110010111` |
| 9 | 22 | `100111011` | `1011001011001011001011` |
| 5 | 28 | `10111` | `1011001011001011001011001011` |
| 4 | 30 | `1011` | `100110100110100110100111010011` |

Exactly **552** unordered seed pairs up to individual translation achieve maximum span 16. The signed reads in the first row are (-V+2W) and (3U-2V), in the three-read basis of the earlier article.

## Exact finite proof

Enumerate the same 273 primitive nonzero obstruction directions from the twelve independently ternary reflection differences. For each seed coefficient vector v register the subset of those directions perpendicular to v. A two-read bank is valid iff its two subsets are disjoint: a common direction comes from at least one realizable Boolean truth table and is exactly a missed nonconservation witness. Generate all vectors by the exact padded 4-bit overlap recurrence in the one-read article, now only through span 30. When merging prefixes keep the multiplicity of words and a witness of smallest total span for each final vector.

The cumulative numbers of signed coefficient vectors at spans 15 and 16 are 57 and 63. The number of disjoint pairs of signatures is zero at 15 and 16 at 16; summing products of the two word multiplicities over the latter 16 pairs gives 552. At each upper limit b from 16 through 30, take the least achievable smaller span. The only drops are the rows of the table. The finite scan is exhaustive globally because all seeds through span three give the zero report and the first seed side of span four is matched at 30. Consequently no longer span can improve any Pareto pair. Each construction and lower bound is about the permitted integer population read, not about all truth-table bits.

## General Rule 150 dilation transfer

The [three-pulse equality](https://github.com/eliottcassidy2000/abstract-structures/blob/cc02486371e057490193b453b6eaa7c580e7308b/abstract-concepts/rule150-dilated-three-pulse-sharp-aperiodic-width.md) is an instance of a more general sufficient criterion. Suppose a finite seed has periodic moving language at width (m-1) from time zero, and at width (m\ge3) some word with an odd-parity internal triple has a non-eventually-periodic occurrence signal along an arithmetic progression of times. Then dilating all sites by (S=2^k) makes its smallest non-eventually-periodic moving width exactly **(S(m-3)+3)**.

For the lower bound, a moving window of width (L\ge2), after separating the low (k) time bits and the start residue, depends on parent words of length at most (2+\lceil (L-2)/S\rceil), by the even/odd decimation rule in the linked proof. Shorter widths are projections of this width threshold and give only periodic sequences. For the upper bound, the odd-start window in an odd-time row maps a parent word of length (m) to one of length (2m-3). Read its interior parent bits directly and reconstruct both endpoints by XOR. A parent odd-parity triple survives as an odd-parity triple centered at an odd index of the lifted word, whereas the competing even start has parity zero at every such center. The named word therefore cannot enter through the wrong start residue. Iteration retains exact occurrence on the progression (St+S-1), where (t) runs over the original progression, and preserves the odd-parity marker. The width recurrence (m\mapsto2m-3) gives the claimed threshold. This is conditional on having a marked witness at the first aperiodic width; not every seed is asserted to admit one there. It is a moving Rule 150 observation, not a Rule 30 prize.

## Archive connections

- [Prime-13 circulant tournament census](https://github.com/eliottcassidy2000/math/blob/18e172d8ff660f9b230c66e1e274fbe1990be375/05-knowledge/results/p13_exhaustive.out): opposite residue pairs give the exact allowed orientations, just as realizable ternary edge differences do here; a generic real hyperplane would miss the Boolean constraint.
- [Three Catalan sequences versus their rank-two ladder](https://github.com/eliottcassidy2000/math/blob/3de2d987a1977a862a403b9a1b102c1dbee3acd3/05-knowledge/hypotheses/HYP-3710-three-catalan-sequences-and-the-hexagonal-A2-ladder.md): the two-read frontier is likewise a family, not a scalar interpolation between the one- and three-read extremes.
- [Collatz value-time poset proposal](https://github.com/eliottcassidy2000/math/blob/79b5697640f004d34f2a484deda75b517f244a23/01-canon/theorems/THM-4514-collatz-value-time-poset-spine-blocks-and-two-place-descent-tree.md): the two coordinates order different data, so the useful objects are nondominated corners and not their mean. This comparison uses the proposed ordering, not any unproved dynamical claim.

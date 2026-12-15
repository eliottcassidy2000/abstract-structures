# A nine-shape basis for the sharp mod-five tent

**Carrier:** the 1,024 signed shapes of a width-thirteen tent, each with a positive integral scale and translation. **Observable:** the minimum wheel-admissible span at each scale. **Projection:** keep only a dictionary of whole shapes, with their original wheel masks and translation costs. **Invariant:** the entire all-scale optimum, not just the asymptotic slopes.

Exactly nine shapes are necessary and sufficient. Every smallest dictionary takes the six mandatory words 87, 155, 171, 211, 812, 936 and one member of each pair {808,940}, {83,215}, {170,683}. The pairs are reflections and share the exact cost at all scales. Thus there are eight smallest labeled dictionaries and one if each shape is replaced by its reflection class (four orbits if reflection is applied simultaneously to the whole labeled dictionary). The three pairs have disjoint demands, so agreeing on their costs does not let one pair replace another.

| Scale witnessing the demand | Complete set of optimal words |
|---|---|
| 16018 | 87 |
| 16017 | 155 |
| 9 | 171 |
| 14 | 211 |
| 19 | 812 |
| 5 | 936 |
| 1 | 808, 940 |
| 7 | 83, 215 |
| 21 | 170, 683 |

For sufficiency use the [finite certificate and all-scale tail proof](https://github.com/eliottcassidy2000/each-problem/blob/0e32e9c0eac4115c59ba59c5443f386835c1d92f/gilbreath/mod-five-sharp-width-exact-scale-onset.md); its replay lists the complete minimizing sets on all 50 exceptions and rules out additional ties elsewhere. The same exact compression works for any periodic finite family of affine cost profiles once a complete family of minimizing sets has been certified: the minimal dictionary is a minimum hitting set of those sets, not the number of distinct local masks. Normalizing by the forced wheel content `g = gcd(s,15015)` removes inactive wheels and reduces every potentially relevant normalized scale to at most 338. 

Compare [CRT guards for consecutive-prime lift](dickson-consecutive-prime-packet-crt-guards.md) for the important failure: preserving admissibility and span says nothing unconditional about consecutive-prime realization. Compare the [joint CRT tails](disjoint-prime-packets-conditional-crt-tail-density.md) for another instance where removing the shared core comes before reasoning about independent coordinates.

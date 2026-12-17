# Alternating circuits and guard palettes

Aliases: two-hit prime guards, equal-sum half-palettes, midpoint shore test.

**Carrier.** Selected integer odd-slot positions in [0,H], with a guard of prime length q in (H/2,H] assigned to one eligible pair. If the wheel at 3 is active, a circuit forces one mod-three residue and one parity on each midpoint shore.

**Readout.** Alternating the signed lengths yields two disjoint equal-cardinality subsets of one mod-six prime palette, with the same sum. This forgets the cyclic ordering, repeated vertices, whether the span fits, and which small-prime residues the vertices exhaust.

**Reconstruction.** Anchor the largest guard at (0,H), alternate positive and negative lengths, and test the physical vertices and residue openings. At the certified minima, a cardinality-marked subset-sum proves the lower bound, and a separate vertex list proves the upper bound. The all-odd-wheel minimum spans are now known for all even lengths 4–42 in this carrier.

**Failure of the inverse.** An equal-sum palette can require extra physical span. The same span can admit one circuit filling all residues at 13 and a different circuit missing a residue at 13. Neither condition says the selected primes occur consecutively.

**Transfer.** In a Mondrian partition, the equal-area list also needs a physical embedding certificate, but the invariant is an unsigned product instead of a signed sum. In a Collatz chain, first contacts and actual intermediate vertices likewise carry data not present in a scalar balance. These are structural analogies, not implications.

- [Exact bracket and six certificate replays](https://github.com/eliottcassidy2000/math/blob/701aeb1ab326201adc0d2739b3afea64a09660eb/research/heraclitus-gilbreath-full-wheel-rainbow-cycles-through-42.md)
- [A six-edge hostile palette](https://github.com/eliottcassidy2000/math/blob/dd295fedad1c0522634e613df8ff7099458eca16/research/gilbreath-two-hit-balanced-palette-geometric-slack.md)

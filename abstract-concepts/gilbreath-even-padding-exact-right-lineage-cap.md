# Gilbreath flag: parity, even padding, and the exact right-lineage height cap

For the [central 00100 crop](gilbreath-centered-unit-flag-parity-run-obstruction.md), parity sees only an anchored three-cell suffix and has two reflected lineages. Holding the even strip at integer zero forces triangular growth. Allowing the strip to use 0 and 2 realizes exact linear growth on the right lineage: the minimum cap through reverse depth d is d at residues 0 and 1 mod 4, and d+1 at residues 2 and 3.

The [sharp proof and complete lift](https://github.com/eliottcassidy2000/math/blob/66a1453cdb3ea21269eba9af847fa4062c70325f/research/ramanujan_gilbreath_right_flag_even_padding_linear_height.md) keep the three-cell suffix right-aligned. The first odd value can only rise backward. A subtraction in the second value forces a following odd rise, and the pair gains at least two. The last value picks out the two depths where one additional unit is mandatory. For the matching construction, halve the 0/2 padding and reconstruct its entire binary strip from a designated terminal bit at each depth using the inverse XOR rule.

| Observation | Preserves | Loses |
|---|---|---|
| Mod-2 inverse crop | Two localized lineages and a maximum odd run of three | Order of odd rises and all even padding |
| Zero integer padding | Two prefix integrations of the unit and triangular height | Other legal reverse lifts |
| Binary padding after division by 2 | Arbitrary designed terminal bit and exact even differences | No information on the actual prime tape |
| Right-oriented signed suffix | Exact linear height and a four-phase endpoint overhead | Reflected lineage is not certified by symmetry |

The comparison is compatible with [prime-wall shelf coverage](https://github.com/eliottcassidy2000/math/blob/64a9b5d4d22e60cd01fe73b757c0d47f342b7932/research/gilbreath-anchored-wall-four-overlapping-cap-two-certificates.md) but does not prove it unbounded. Next: classify the reflected lineage or force orientation against actual consecutive primes without assuming a bounded even strip.

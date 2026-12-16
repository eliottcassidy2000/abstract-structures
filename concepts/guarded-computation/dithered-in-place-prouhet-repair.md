# Dithered rounding exposes in-place moment switches

**Use when:** a real 0–1 relaxation matches a few moments, and the remaining integer obstruction is that positive and negative corrections must use physically available slots.

1. Round cumulative mass to floor or ceiling, with successive rounded differences in {0,1}. If choices are tied or free, vary them rather than repeating the same threshold. The prefix discrepancy stays below one; summation by parts reduces the grade-k rounding defect to the scale of the kth moment of a single site.
2. Find a translated pattern of required 0/1 orientations by intersecting shifted bit masks. Only toggle where all required input orientations are present. A product of finite differences of order k leaves grades below k unchanged.
3. After each toggle, remove its positions from the available masks if the physical protocol requires disjoint moves. Verify the final integer moments directly; the heuristic search for a pattern is not itself a correctness certificate.
4. A small reserve can absorb the residual digits that the in-place menu cannot express. Check the orientations in that reserve independently.

[Worked example and exact replay](https://github.com/eliottcassidy2000/math/blob/4ad29175a0c0a7520ad5f9c0d8060ee94733d4a3/research/gilbreath-octic-1048576-dithered-in-place-repair.md): at width 1,048,576 a four-hole frozen octic uses in-place corrections plus 486 suffix flips. [Independent variant](https://github.com/eliottcassidy2000/math/blob/f8736bc27803322ec083e7a79225940966aab380/research/gilbreath-four-hole-octic-exact-onset-1048576.md): reserve the switches before fitting the slabs instead. Both preserve named slots. Neither implies the frozen tape is a window of consecutive primes.

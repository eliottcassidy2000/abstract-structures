# Exact first-stage allowance for two radial translation repairs

[Gauss's detour](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f99be7b091ce0860d3130ab84173fdcc2814b6ac/research/gauss-project11-radial-repair-geodesic-detour.md) fixes the first step to a nearest repair in its chosen direction. **Allowing extra edits buys down the detour one-for-one, but only in complete Frobenius orbits.**

For a fixed radial map and a chosen matching e, write D for its direct full repair distance, J_e for Gauss's nearest-first surcharge, and b for the allowed first-stage overspend relative to the one-direction optimum for this map and matching. Among the Frobenius coset orbits that contribute one surcharge per coset, choose a subcollection with total size S as large as possible subject to S≤b. The optimal staged total is D+J_e−S.

## Local Pareto law and orbit quantization

For a square, a positive surcharge occurs only for type 1111 or for type 211 when its repeated pair is a matching edge. In either case choose a most frequent final corrected label. The bad matching edge missing this label can be treated in two ways: retain one former label, spending one edit now and two later, or use the final label on both endpoints, spending two now and none later. This exchanges exactly one additional first-stage edit for one saved total edit. There is only one such edge for this endpoint. At zero overspend, no endpoint can beat Gauss's nearest-first optimum. At positive overspend the direct distance is an unconditional lower bound and is already achieved with one extra edit on a penalized square; all other squares already attain it at zero. This proves the entire local Pareto curve, even allowing non-majority endpoints. For odd-order Frobenius, stabilizers act trivially on each square and the same decision must be repeated across a coset orbit. That gives the stated subset-sum formula. At odd prime degree m, the only fixed coset is the pinned B: if Frobenius moves a representative by b∈B, iterating m times gives mb=b=0, so the representative is already fixed. Every penalized orbit therefore has exactly m cosets.

## The two F32 curves

Let B be a nonnegative edit allowance. Among the 480 radial maps, with a favorable first direction, the optimal total is
```
max(500, 560−5 floor(B/5)).
```
If the map is chosen before an adversary names the direction, the optimal worst staged total is instead
```
max(500, 570−5 floor(B/5)).
```
The repair strategy may depend on the named direction in both cases, and allowance is always relative to that map and direction's nearest first repair. Thus the first allowances that reach a direct geodesic are 60 and 70. The lower bounds use D≥500 and the respective exact minima 560 and 570 of D+min_e J_e and D+max_e J_e. Both endpoint pairs occur: the former uses (D,min J)=(500,60) as in Gauss; the latter uses (D,max J)=(500,70).

For replay, run Gauss's F32 loop unchanged, recording both D+min(J) and D+max(J). Among maps with D=500, six have sorted surcharges (60,70,70) and six have (70,70,70). This certifies attainment in the adversarial variant; enumeration of all 480 confirms the lower bound 570. The local Pareto identity was additionally checked exhaustively on 2,304 cases (all four-label squares, all three matchings and allowances 0,1,2), by testing all matching-constant intermediates and all four endpoints.

## Three archive transfers

- [Luminet face steps and pentagon holonomy](https://github.com/eliottcassidy2000/math/blob/14b41eb6ce1dc5de3c6dc7c5a21f77da94a57d9e/research/luminet-dodecahedral-tournament-selectors-and-pentagon-holonomy.md): pairing local moves is not equivalent to triviality after composition. Here the order of the two projection steps leaves an observable detour.
- [Twisted Rule 180 returns](https://github.com/eliottcassidy2000/math/blob/14b41eb6ce1dc5de3c6dc7c5a21f77da94a57d9e/research/rule180-twisted-ring-returns-pascal-necklaces.md): an exact cyclic constraint makes the available free choices live on whole repeated blocks, like the five-coset granularity here.
- [Petersen matching flips](https://github.com/eliottcassidy2000/math/blob/14b41eb6ce1dc5de3c6dc7c5a21f77da94a57d9e/05-knowledge/results/riemann_tournament_dictionary_matching_flip_petersen_20261211.md): distinguish the physical flips in a labeled walk from what a quotient counts. Here the total counts positions edited twice, not only distinct positions in the endpoint difference.

The replacement maps preserve pins and Frobenius but are not subject to a degree bound or an additivity requirement. This is finite Hamming geometry, not integral shtuka descent.

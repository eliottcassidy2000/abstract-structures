# Exact shared-phase rectangles for two immediate index-two clocks

The [relative-phase absorber](https://github.com/eliottcassidy2000/abstract-structures/blob/9d2cd1e319eb6b3056e6b3e022b0b5922adc8fa9/matrix-tournament/index-two-prime-relative-phase-absorber.md) closes one residue class of the absorber exponent. The [independent 71–239 calculation](https://github.com/eliottcassidy2000/math/commit/b222766673dfd9fb79219ed2b06e8f7468c26470) obtains the whole rectangle by a checked corner. The following replaces the corner by a uniform pairing argument, valid for a family of shared phases.

Let p,q be distinct odd primes, each with odd doubling order equal to half the group of units, both with immediate order growth. Let h_p,h_q be their prime orders, assume p∤h_q and q∤h_p, and write c=gcd(h_p,h_q). Assume c≡1 mod 3. For every a,b≥0 the clock with terminal gcd p^a q^b has
[
O=2a+2b+4cab,
\qquad
\mathrm{opt}_{3,4}=(m+1)/2-\lceil O/6\rceil.
]
That is, the nonzero odd orbits admit floor(O/3) disjoint Schur triples. There is no small-prime or corner instance to solve.

## Organize by the old signed orbit

Fix one p-layer and one of its two signed orbits, with representative u. Over it each positive q-layer has two sheets indexed by the relative phase modulo c. The hypotheses on order growth and cross-divisibility mean reduction on both normalized prime coordinates preserves the sign and that phase, even at higher powers. The six-column construction packs all but an opposite pair at a chosen common phase in each q-layer. We can reserve the same phase across the entire rectangle. The zero q-layer contributes one old orbit.

There are two operations on this bank.
1. Three ordered positive q-layers spend the opposite pairs of the two upper layers on the two lower reserves. In CRT coordinates take first inputs (u/2,U) and (u/2,C−U), giving (u,C); because C has smaller q-order, C−U reads as the opposite upper phase after normalization modulo q. Taking U as half the chosen reserve matches the common phase. This also works with C=0 to absorb the old orbit into one positive layer.
2. Pair the two opposite p-orbits of a fixed p-layer. If both keep the same q-layer j and the same phase, their four remaining mixed orbits read (u,±U) and (−u,±U). The two sums with equal q signs are (0,2U) and (0,−2U), which consume exactly the two pure q orbits at layer j.

## Schedule the exponents

* If b=0 mod 3, tile all positive q-reserve layers in groups of three. Only the pure p tower and pure q tower remain; the latter packs perfectly, the former reaches its floor by the [index-two reserve theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/e3a0606911ec13af8e59903cb9fe0a7828b433f6/matrix-tournament/schur-short-route-index-two-reserve-towers.md).
* If b=1 mod 3, reserve one positive layer for the old-zero absorption; the pure q tower alone remains.
* If b=2 mod 3 and a is not, swap roles. If **both** are 2 mod 3, swap if needed to make b≥a. Assign a **distinct** retained q-layer to each p-layer, with the same assignment on its two signs. For each signed orbit keep that assigned layer and any one other. Tile all other q layers in increasing groups of three and use the other retained layer for the zero-slot absorption. Operation 2 now consumes both pure q-orbits at each assigned layer. The b−a unassigned pure q-layers are a multiple of three and pack in groups of three, even if nonconsecutive. Nothing remains.

At 71 and 239, c=7 and O=2a+2b+28ab. Literal CRT checks cover all 192 rectangles with 1≤a,b≤8 for (7,23), (23,47) and (71,239), comparing normalized signs and relative phases rather than scanning the full residue ring. In particular (2,2) at 71–239 gives 40 triples on 120 orbits. This is an exact finite route result, not an absolute descent statement.

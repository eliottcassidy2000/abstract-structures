# The third recurrent phase gap is 14/17

[Cauchy's nested shifted grids](https://github.com/eliottcassidy2000/math/blob/bf1328d50ceea865d73b1cb597b4541d2d4830e7/research/cauchy-erdos935-diamond-nested-phase-gap.md) read relative phase by doubling. [Heraclitus](https://github.com/eliottcassidy2000/math/blob/4e9452f91b2bcf06c05cbb6a41902403f3f8e61a/research/heraclitus-erdos935-diamond-grid-phase-second-gap-any-base.md) identified the first two positive recurrent disagreements 2/3 and 4/5. The third is **14/17**. Equivalently,

    limsup_n ||2^n x|| < 7/17
       implies limsup_n ||2^n x|| ∈ {0, 1/3, 2/5}.

The 7/17 orbit attains the endpoint, so there is no missing smaller positive value. This prices a recurrent label disagreement in the limiting metric grid, not an arithmetic prime block.

## Eight-state exact proof

An orbit with limsup below 7/17 is eventually in [0,7/17]∪[10/17,1]. Multiply the circle coordinates by 34. The endpoints of the forbidden middle interval and their doubles give, with 0 and 34, the allowed open intervals

    A=(0,6), B=(6,10), C=(10,12), D=(12,14),
    E=(20,22), F=(22,24), G=(24,28), H=(28,34).

An orbit hitting a nonzero endpoint is the endpoint cycle up to shift, with limsup exactly 7/17, and thus cannot occur under the strict hypothesis. Hitting zero is the zero case. For the remaining orbits use the following exact doubling transition graph; images hit whole cells because the endpoints are forward invariant:

    A → A,B,C       B → D
    C → E,F         D → G
    E → B           F → C,D
    G → E           H → F,G,H.

Its recurrent components are the loops A,H, the two-cycle C,F, and the four-cycle B,D,G,E. Any infinite path eventually stays in a single component. A prescribed infinite itinerary has at most one orbit point because doubling expands by 2 within every cell, so a repeated loop or cycle gives the named periodic point. The fixed values are the zero orbit (the open loops have no interior fixed point); the two-cycle is 1/3↔2/3, and the four-cycle consists of the nonzero fifths. Finally 7/17 doubles around

    7,14,11,5,10,3,6,12   (mod 17),

with maximum centered distance 7/17. Multiply by two to convert centered phase distance into the aggregate label disagreement in the diamond-grid model. The finite-graph method keeps the endpoint orbit separate from the open survivor cells, like the [atlas first-hit distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md).

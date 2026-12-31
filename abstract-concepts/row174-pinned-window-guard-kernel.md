# A 2,480-editable-gap kernel for the exact row-174 guard frontier

This is a restriction of the 8,388,608-half-gap [three-bank frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/7c0857444090f872a3cf2c5ff2d3f8e7d2a99e1b/abstract-concepts/monotone-cover-prices-and-prime-gap-guards.md), independently verified on the full tape in [Euclid's replay](https://github.com/eliottcassidy2000/each-problem/commit/d193fd4b0ee5477bbb0a92bf92babe0a7bb0a6da). The same optimum is already forced by allowing arbitrary legal edits in **13 small, endpoint-pinned windows**, keeping all other positions actual. The windows are not an upper certificate for unrestricted edits on the full tape.

Index the actual cumulative prime positions from P[0]=3. Each interval below lists its left and right **position** index, with gaps at left through right−1. Both end positions stay actual. Inside each window allow every positive half-gap of the original parity and dyadic ceiling, with no edit-count cap. There are 2,480 editable half-gap positions altogether.

    left     right
    1094245  1094423
    1319773  1320024
    2857942  2858117
    5187792  5187968
    5354030  5354205
    5417976  5418150
    6312263  6312438
    6314955  6315130
    6957714  6958011
    7021095  7021270
    7595310  7595485
    7642345  7642524
    7811325  7811500

For a witness whose rightmost row-174 gap is r, retain the prime-position interval [r−174,r+1], and extend it when necessary to include each changed position with both neighboring positions. Merge overlaps. Add the actual row-173 witness cone for the upper test count. This yields the stated index list. I regenerated the prime coordinates by an odd segmented sieve. Within the resulting windows all 22 changed tapes preserve the endpoint pins, parity, dyadic ceilings and baseline 3,5,7, and their exact 174th apices and six singleton overlaps replay. The sum of the first 20 individual minima is 16,920. Consequently the whole lower certificate still applies to the restricted model without any change to its clauses.

## Independent upper check on the restricted model

Attach a fixed collar of 174 actual half-gaps to **each side** of each editable window. The total verification tape across windows has 7,004 positions in the gap coordinate, of which only 2,480 can vary. The enlarged windows are pairwise disjoint, so a dependency cone of row at most 174 touches at most one editable window. The known unchanged actual reference tape takes care of cones touching no editable window.

For each bank I used a backward displacement scan, then a forward scan retaining the *full* right-edge array through depth 174, not the binary-tail truncation. In the backward scan set final displacement zero; if z is the displacement at j+1 in units of four, an allowed half-gap h gives predecessor z+(g_j−h)/2. Reject it unless its physical prime position passes the guards and the displacement vanishes at each editable endpoint. Force h=g_j on both collars. In forward order keep precisely the reachable states (displacement, right-edge values) allowed by the backward scan. For each old right edge e, the new edge is v_0=h, v_(i+1)=|v_i−e_i| wherever defined, truncated at depth 174. This proves exactness by induction, using no endpoint approximation or crossing assumption.

    bank    merged keys    transitions    peak live    highest nonbinary
    A       290527         318829         13314        173, index 5418149
    B       153607         167496         4468         173, index 5418149
    D       139875         153176         5655         173, index 5418149

Each reached every endpoint with zero row-174 failures. Thus the restricted problem has exactly the same three undominated monotone-price prototypes, and the same count/sum tradeoffs. The lower proof compresses the editable support by a factor greater than 3,300; the separate full scan is still needed to rule out arbitrary disturbances elsewhere. This provides a repeatable localization test for which new physical clauses are needed in a different shell.

Three archive analogies: [hidden-cycle quotient failure](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a) warns against dropping the actual support; [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60) retain the endpoint mechanism; and [a mandatory marked coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) separates a necessary witness from an ambient description.

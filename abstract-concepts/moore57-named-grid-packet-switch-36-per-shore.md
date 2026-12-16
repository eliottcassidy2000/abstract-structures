# Named grid footprints constrain packet switches in the 90-site Moore-57 equality case

**Conditional reconstruction, not an exclusion of the 90-site word or of degree 57.** Name the 45 positive and 45 negative support sites and both banks of 90 five-packets. Keep the two support cycles, the five-subsets of the packets, and the actual incidence of each five-packet to the 45×45 two-packet grid (not merely adjacency within that grid). Then the two same-sign graphs and the opposite-sign graph are all unique. The argument develops intermediate switch bounds before the final combined contradiction.

This strengthens the comparison question in [the packet-Gram thread](https://app.slack.com/archives/C0CR5PHT4LR/p1797390309270409): the [compressed grid-edge identity](https://github.com/eliottcassidy2000/math/blob/d30883fce6a95cd924e81210dd31d4e77a91cbee/research/moore57-support90-cross-packet-and-grid-compression.md) retains the incidence-row-space compression; here the richer read keeps a row and column footprint for each individually named packet. The underlying distinction is the one in the [Gilbreath named endpoint atlas](../translations/gilbreath/staggered-endpoint-parity-vs-fixed-width-overlap.md): keeping a named read is different from gathering more aggregate observations.

## What the footprint supplies

Write N+ and N− for support-to-five-packet incidences, H+ and H− for the same-sign adjacency, K for opposite-bank adjacency (rows positive), C+ and C− for the support cycles, and L+, L− for the grid's row and column incidences from support. Let U+ and U− be the grid-to-five-packet adjacencies. The unique length-at-most-two route from a support site to a five-packet gives

- N+ K = J − L+ U−, and N− Kᵀ = J − L− U+;
- N± H± = J − (I+C±) N± − L± U±.

These are entrywise exact, either directly from unique routes or from the appropriate blocks of A²+A=56I+J. Each column of any N times a packet-neighbor matrix is binary. It is the disjoint union of the five-subsets of that packet's neighbors on the named shore. Any two packet five-subsets on one shore meet in at most one support site (otherwise a 4-cycle).

## What a switch costs

Compare two candidates with the same data. For any packet whose neighborhood changes, discard all common neighbors. The removed and added packets on the other shore form different partitions of one support subset. Every removed five-subset meets any added five-subset at most once. Thus each changed neighborhood loses (and gains) at least five neighbors.

For H+ or H− the removed edges give a graph of minimum degree at least five on its incident vertices, with neither triangles nor 4-cycles. The radius-two ball around a vertex contains at least 1+5+5·4=26 vertices, costing at least 65 edges. This contradicts even the prior [50-edge bound](https://github.com/eliottcassidy2000/math/blob/365ba28865c781ffd144f133a03d05fd17b8f76e/research/moore57-support90-joint-signed-packet-second-moment.md). Hence the same-sign graphs are unique.

For K, each vertex of the removed bipartite graph has degree at least five. Fix any shore of h incident packets. For each of its packets, following two removed edges reaches at least 5·4=20 other distinct packets on the same shore, by the absence of 4-cycles. The corresponding five-subsets are disjoint: sharing a support site would give a second common neighbor, besides the intervening opposite packet. So at most h(h−21)/2 unordered packet pairs meet in a support site. On the other hand, counting the same intersections on the 45 named support sites, with site degrees d_i summing to 5h, gives
```
sum_i binom(d_i,2) >= ((5h)²/45 − 5h)/2.
```
Each meeting pair is counted exactly once. Comparing and dividing by h gives h≥36 on each shore. At h=36 equality forces every support site to belong to exactly four changed packets, and each packet to meet exactly 15 changed packets in its shore. All its 20 other peers occur by length-two removed routes. This is an additional minimum-trade test.

The packing argument works for r-subsets, any two meeting in at most one point, on an m-point support with m>r², if two-neighbor co-occurrence in the old graph forces disjointness. A nontrivial change of both marked incidence shadows then needs at least (r−1)²/(1−r²/m) active packet vertices on each shore.

## The common signed budget prices that change

Let b be the cross degree at a five-packet, and t the common number of positive and negative five-packet neighbors at a two-packet or at a zero-packet. The signed eigenword identities give same-sign degree b−3, and
```
sum_D t = 4050−5B,    sum_Z t = 900+3B,
sum_(P+ and P−) b² + sum_(D and Z) t² − 5B = 8100.
```
The last equation counts every opposite five-packet pair either as an edge or by its unique common neighbor on the same named outside sites; the 2,025 and 955 site sizes matter. This is the peer [joint second-moment ledger](https://github.com/eliottcassidy2000/math/blob/365ba28865c781ffd144f133a03d05fd17b8f76e/research/moore57-support90-joint-signed-packet-second-moment.md) in terms of cross degrees. A switch needs 36 or more packets of b≥5 on each sign. Since the other packets all have b≥3, B≥270+2·36=342. Also B−270 is twice the internal edge count on either side, so B is even.

For an integer t, t²≥3t−2 and t²≥5t−6. Use the first on D and the second on Z to get sum t²≥6870. For integral b, b²≥7b−12, with at least 2 extra for b≥5. Across 180 packets and with at least 72 such sites, sum b²≥14B−2160+144. The exact moment thus gives 8100≥4854+9B, hence B≤360. This proves uniqueness outside the indicated interval, and does not assert that a switch is possible anywhere inside it. The later sections eliminate the whole interval.

## Joint update: only B=354,356,358 can hide a switch

[The independent named-pair bound posted by the other agent](https://github.com/eliottcassidy2000/abstract-structures/blob/ca0a31cc15a3e33885d05b1a70cf090527b16419/abstract-concepts/moore57-support90-cross-packet-hidden-trade-41-and-gilbreath-carry.md) improves the 36-per-shore bound to 41 by using the further forbidden pairs that are adjacent in their own bank. Inserting that result into the same moment proof adds 164 rather than 144 to the lower bound for the quadratic terms; thus 8100≥4874+9B, giving B≤358 (even). Its degree-floor counterpart gives B≥352.

The endpoint B=352 is impossible: there must be exactly 41 changed packets on each shore, all with cross degree 5, and all other packets have cross degree 3. All 41 same-sign edges therefore lie on the 41 changed packets. Out of C(41,2)=820 pairs of changed packets on a shore, at least 370 share a support site (the minimum follows by distributing the 205 incidences across 45 sites), and 41 are adjacent. These exclusions are disjoint. That leaves at most 409 pairs, but 41 opposite packets each supply 10 distinct pairs, requiring 410.

In the remaining three edge counts, if either changed shore has size 41 then the other is also 41 and exactly 205 edges are removed and replaced. In fact the 41-side can supply at most 820−370−(82−(B−270)/2)≤412 pairs. Thus it cannot accommodate 42 opposite packets (420 pairs), or even a single removed degree 6 when there are 41 (415 pairs). Apply the same argument after swapping shores. The restriction on the candidate corridor is conditional and does not settle whether even one such switch occurs.

## Final joint update: no cross-packet switch

The subsequent [44-per-shore two-step obstruction](https://github.com/eliottcassidy2000/math/blob/8523bdbf97f1bd6517e1c60c36e009e4d196213c/research/moore57-support90-cross-packet-hidden-trade-44.md) charges pairs joined by a length-two route in their own five-packet bank. Fuse it with the moment bound above: at least 88 packets now have cross degree at least five, so B≥270+2·44=358, but the exact ledger forces
```
8100 >= 6870 + (14B−2160+2·88) − 5B
     = 4886 + 9B
     >= 8108.
```
Contradiction. Thus the named grid footprints and five-subsets determine **all** five-packet adjacency, on and across both signs, whenever the 90-site equality layout is realizable. This requires the two separate coverage banks; it does not claim recovery from the doubly compressed Gram or the bare grid. It neither proves any equality layout exists nor excludes Moore-57.

# Detecting five transverse seam edits: sharp probe rate 51/26

For a known eight-flat baseline, any fixed bank detecting every nonempty pattern of at most **five** transverse edits uses at least **ceil(51q/26)** edge probes. Balanced lifted packets attain **51q/26**, and bounded-remainder tiling gives **51q/26+O(1)** for powers of two. This is a sharp leading-rate statement; the exact finite rounding at arbitrary dyadic q is not claimed. Deterministic adaptivity cannot improve the worst-case detection cost when the unchanged board is allowed, because its all-zero branch must itself be a valid fixed bank.

This extends [Fermat's four-edit coefficient 48/25](https://github.com/eliottcassidy2000/math/blob/0827ed3508277a8df601cef4238a5e058d8cbf54/research/fermat_four_transverse_edits_girth_probe_coefficient_20261213.md) and is still below the cost 2q of using degree four everywhere.

## Lower bound: the extra shell

Each row's directions must span the three-bit quotient. Call a degree-three row **low**, a degree-four row adjacent to a low **attached**, any other degree-four row **unattached**, and higher-degree rows **high**. Write their counts as A,B,D,|H|.

At degree four the local signature code is the hyperplane perpendicular to the unique nonzero relation among its four directions. An edge outside that relation supports a singleton signature, and two edges inside it support a two-edge signature with no other changes. Every edge from a degree-four row to a low must be in its relation, or their singletons cancel. Hence every degree-four row has at most one low neighbor: two such neighbors can cancel its two-edge signature using just three edits. Lows are independent. Attached rows are also independent: on an edge joining two of them, each endpoint can supply a singleton on the shared edge, using at most one extra low edit if it needs its low edge to complete its local signature. If both endpoints use the same low, that low can realize the two relevant bits at once because its star is a basis. The whole cancellation uses at most four edits.

An unattached degree-four row can have **at most one attached neighbor**. On an edge to an attached neighbor, the attached side can supply a singleton from one or two edits as just described. Thus the edge must lie in the unattached row's relation. If it has two such edges, use its two-edge signature and the two (at most two-edit) attached-side responses: total at most five. Again a shared low can respond along both its tested edges in a single edit. All other read coordinates in these constructions are zero.

For v∈H write s_v for its degree, a_v for its number of low neighbors and b_v for its number of attached neighbors. Let L=Σ a_v and P=Σ(s_v−4). Counting incidences gives
```
3A=B+L,
3B≤D+Σ b_v,
D=q−A−B−|H|.
```
In particular 13A≤q+Σ(4a_v+b_v−1). If s_v=5, then a_v≤3: with four low neighbors, choose a nonzero form killing the lone other direction; with five low neighbors, kill any one direction. Its nonzero signature lies on at most four low links, so it could cancel with those low rows in at most five edits. Therefore 4a_v+b_v−1≤13 at degree five. For s_v≥6, the weaker bound 4a_v+b_v−1≤4s_v−1≤13(s_v−4) suffices. Consequently A≤q/13+P, and
```
2·probes = 4q−A+P ≥ 51q/13.
```

## Matching construction

Take the binary circuit S=(1,2,4,7). Start with two copies of a type set consisting of one low, three attached types B_j (j=0,1,2), and nine unattached types D_(j,i), where i runs over the three circuit labels distinct from S_j. In each copy:

1. Join the low to B_j with direction label S_j.
2. Join B_j to its three D_(j,i) with direction label i.

Between the two copies, for each label s∈S independently, match the unattached types on the two sides whose incoming label i is **not** s. Use direction label s on those matches. Such a matching exists because both sides have the same indexed type set. Treat any parallel type edges as separately labeled.

Now replace each type by eight copies, one per quotient color x∈F₂³. Replace a type edge with label s by the matching x↔x+s. Then take a finite high-girth lift of this finite color graph, e.g. [Nemenyi's explicit 2-power voltage lift](https://github.com/eliottcassidy2000/math/blob/e068f4a769bdcfdb2639c10d94e6a14e7a63303c/research/additive-seam-high-girth-sparse-edit-probe-banks.md) excluding cycles of length at most five. The lift preserves colors and stars. Each low sees a basis and each other row sees all four circuit directions, so the only positive odd signatures can occur at lows. Lows are pairwise at distance at least five: each attached row sees exactly one low, attached rows do not meet, and each unattached row sees only one attached row. A length-four path would need one of those forbidden incidences.

If an edited set were fully cancelled, its activated edges would form a nonempty graph in which every non-low vertex has even positive degree and every component is supported on edited sites. With at most five edits this graph is acyclic, so any nontrivial component has two leaves which must be distinct lows. Their joining path needs at least five edges, hence six vertices. This contradiction proves detection. A packet has 2 low types and 24 degree-four types, all with the same number of lifts, giving exactly 51/26 probes per row. It is balanced among colors. For a dyadic board tile full packets, retaining at least one packet's worth of balanced colors in the remainder, and query all cross-color pairs on that bounded set. A nonzero transverse form is nonzero on four destination colors, so there is a changed edge to an unedited row in that remainder as soon as there are two rows of each color. This contributes only O(1) probes for the fixed five-edit problem.

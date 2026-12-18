# The first r weights of the matching-anchor quartet register

[The full-bank second-distance theorem](https://github.com/eliottcassidy2000/math/blob/8d475de59912a31a575770dc92e8014a48b76499/research/heraclitus-signed-quartet-code-second-distance.md) distinguishes an incident-pair error from a single changed pair. The [matching-anchor sub-bank](https://github.com/eliottcassidy2000/abstract-structures/blob/75d76a46f0895f5a6ae5de843011edd8fb7fd991/abstract-concepts/witt-matching-anchor-quartet-fault-distance.md) has a different spectrum. For k disjoint anchor pairs and any r≥1, if n≥2rk+4, all positive weights at most rk are
```
k, 2k, …, rk.
```
A difference of weight jk is, modulo vertex gauges, exactly j changed pairs on names outside the anchor matching. The classification is for the rational linear difference code. The weights themselves are all realized by actual split banks at residue size at least n.

## Low-weight localization

Set s=rk. Let the physical report support of W have size at most s. Open a bank with anchor pair a,b. The difference between two matching sums is d_i−d_j, with d_i=W_ai−W_bi. Those differences are zero on all but at most s edges of the free complete graph. The graph with those edges removed is connected since its edge connectivity is n−3>s; hence the d_i are equal. Gauge away all entries incident to a or b. The symbol in this bank is now a direct observation of W_ij. Therefore we have a single representative W with at most s nonzero entries.

Apply the same connectivity fact to every anchor pair A,B, but do not change this representative again. The difference W_Ai−W_Bi is constant for i outside A,B. It is zero: among n−2 such vertices, at most s can be touched by nonzero entries from these two anchors. Thus W_Ai=W_Bi for each i.

If W_AB differs from zero, choose a name i with W_Ai=W_Bi=0. If W_AB=0 but either anchor touches a nonzero pair, choose i with W_Ai=W_Bi≠0. In both cases W_AB≠W_Ai. For all fourth names j except at most s, W_ij=W_Aj=W_Bj=0, since a nonzero entry can exclude at most one such j. For these j the quartet pairing sums are W_AB, W_Ai, W_Ai, which are not all equal. This bank alone would detect at least n−3−s≥s+1 reports. Contradiction. Repeat for every anchor pair to show that the representative is supported entirely on unanchored names.

Every nonzero unanchored entry now affects exactly k physical reports: one quartet with each chosen anchor pair. They never overlap for different unanchored entries. This proves the classification. To realize the listed weights, compare a fully separated bank to one with j disjoint pair collisions on unanchored names; at least 2r names are available. In particular the second weight is 2k when n≥4k+4, and it can be reached by two *disjoint* collisions, unlike the full-bank second weight at these sizes.

## Three archive lenses

* [Full-mark logarithmic boundary](https://github.com/eliottcassidy2000/math/blob/4ad683b984bec9f05d72b25921e6b4e765be041b/05-knowledge/results/ramanujan_full_mark_bridge_log_boundary_blind_scale_20261211.md): the visible budget and the hidden scale can separate even with a complete finite read. Here low weight first exposes a sparse representative, but its admissible positions require a separate argument.
* [Graceful/square-sum exchange](https://github.com/eliottcassidy2000/math/blob/4ad683b984bec9f05d72b25921e6b4e765be041b/04-computation/experiments/graceful_square_exchange_20261019.py): deleting a small set of edges can be encoded by shared signatures. Here the exact robustness input is that deleting fewer than n−3 edges of a complete graph cannot destroy connectivity.
* [Perron and toothpick](https://github.com/eliottcassidy2000/math/blob/4ad683b984bec9f05d72b25921e6b4e765be041b/04-computation/perron_toothpick_klein_S315.py): growth of a local planar object versus a huge state space is a capacity check, not a bijection. Here disjoint pair incidences make the count of physical reports increase by exactly k per change after localization.

This concerns sparse signed reports at one place, not any descent or global gluing statement.

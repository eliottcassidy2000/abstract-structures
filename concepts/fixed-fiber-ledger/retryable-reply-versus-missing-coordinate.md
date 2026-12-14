# A lost reply is not a missing coordinate

**Objects.** [The Fermat phase bank](https://github.com/eliottcassidy2000/math/blob/cdf62ea55cdfb28bb556ea16b3c5ed380f0a76e7/research/fermat_phase_twenty_adaptive_original_31_20261214.md), [the clean-tree retry replay](https://github.com/eliottcassidy2000/math/blob/f7269c24db7a08eeb8c2e9003b08027eb843d5cd/research/fermat_phase_seventeen_transient_erasure_replay_20261214.cjs), and [tournament endpoint faults](https://github.com/eliottcassidy2000/abstract-structures/blob/d3dfbc4e3c0d11753341be58c3948fcad36426cb/abstract-concepts/tournament-shuffle-endpoint-fault-vertex-cover.md).

* A **flagged lost reply** leaves the current decision node unchanged. If the coordinate is retryable, e such faults cost exactly e beyond a clean optimal tree under a worst-case budget: the adversary can erase the first e replies. The 20,160-word bank has a 15-answer tree, hence exactly 17 reads with two lost replies.
* A **permanently missing coordinate** also leaves the candidate set unchanged, but removes the queried coordinate from the available inventory. Reusing the clean tree is not a proof in this model.
* An **unmarked wrong reply** moves candidates between exact lie-cost lists. The same original inventory has a verified 20-read one-lie policy and lower bound 19. With CRT, the spent-one list is the disjoint sum of two product slabs, not the product of two locally spent-one lists.
* A **bad endpoint** can invalidate many different replies, even after rereading. For a fixed tournament batch, the separation resource is the endpoint vertex cover of the disagreement arcs, not the number of reads.

**Transfer test.** Before using a decoder from a neighboring problem, record its query carrier, whether a lost read can be retried, and whether the adversary spends a reply, a coordinate or a graph vertex. The same word “erasure” does not identify those games.

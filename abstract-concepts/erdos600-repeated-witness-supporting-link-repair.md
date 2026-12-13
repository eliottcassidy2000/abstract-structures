# Erdős #600: replacing a repeated witness instead of reusing it

**Starting cards.** [Fixed-host Farey obstruction](farey-odd-link-parity-two-fano-registers.md) separates local triangle support from simultaneous legality. [Littlewood’s sunflower reduction](https://github.com/eliottcassidy2000/math/blob/78fc80c7c6aad80326d840a007493493b792bbf6/research/littlewood_erdos600_matching_conflict_and_sunflower_20261213.md) isolates repeated witnesses as an open obstruction for the actual undirected extremal problem.

**Transfer.** At one hub, delete its shared witness edges and clean unsupported edges. In one witness’s old link, each nonisolated eligible endpoint can then get a new spoke: old edges between the endpoints supply the new triangles, without charging the deleted witness edges again. At cap b, the gain is at least the number of such endpoints minus (2b+1) times the witness-union size.

**What remains.** At a bounded-gap extremizer, a large repeated class cannot obtain most old support through its own class. It must touch many nonneighbors of the hub already having at least b+2 common neighbors. This is a new structural requirement, not a proof of either limit in [Erdős #600](https://www.erdosproblems.com/600).

[Full proof and 68,004 finite checks](https://github.com/eliottcassidy2000/math/commit/cd4f99d7aeed256a2f4a1d4ca06571e57ca5b9f3).

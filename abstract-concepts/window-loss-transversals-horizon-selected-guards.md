# Window-loss transversals for horizon-selected tests

- **Carrier:** words in a fixed alphabet with a fixed physical advance per slot; each guard comes with a local phase and an individual survival horizon.
- **Move:** embed a shorter window at a named slot. A phase that accepts the long word restricts to a phase that accepts that window, after translation by the slot advance.
- **Read:** every inconsistent short-horizon guard bank contributes a hyperedge. The short-window failure set must hit every hyperedge, but it can only use guards whose individual horizons expire before the long length. First delete all nonexpired vertices from the hyperedges; then take transversals.
- **Mark:** keep both the physical slot and the guard name. Even when two slots have the same abstract loss alternatives, their legal phase boxes can be different.
- **Example:** in the [cap-291 hub replay](https://github.com/eliottcassidy2000/math/blob/946af243699e7a71906a5e8a76455c873535ff16/research/gilbreath-hub-window-loss-transversals-and-eighteen-return.md), each 17-window inside a full-bank 18-word loses 677 or both 541 and 593. The suffix always loses 677, but the replay gives a prefix that keeps it. Three separate full-word guards independently certify the suffix loss.
- **Scope:** a transversal is necessary, not automatically realizable. Independent local phases do not establish one integer start across infinitely many primes or a run of actual primes. With a fixed guard bank, accepted words do restrict to accepted windows.

Compare [coherence versus cost](../concepts/coherence-vs-cost/README.md) and the [signed sieve covers](../concepts/hidden-mixed-direction/signed-sieve-bipartite-covers.md). Their covers live on selected residue vertices; here the vertices are the names of expiring guard tests, not residues or physical coordinates.

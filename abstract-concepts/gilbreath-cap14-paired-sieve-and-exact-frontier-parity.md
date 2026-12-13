# Cap-14 parity frontiers: a strided pair and a short check are different marks

The [archived cap-14 binary bound](https://github.com/eliottcassidy2000/math/blob/20edafeea6ecc84501cebaad2ae5c4f9bcbeb7ce/05-knowledge/results/nemenyi_gilbreath_gap14_binary_by_dyadic_pair_20261212.md) gets depth 217. Its cap-two row at depth 83 forces a later hot cone to have even frontier parity. On the prime labels that condition is D^84 c=0 over F₂.

- **Relaxation:** raise the order to 128. This says two lanes agree after a shift of 128 and lets a paired state graph retain the named join. Replaying one cut earlier improves the bound to 216.
- **Exact read:** 84 has high bits 64,16,4. Retain its eight-cell parity test on each completed stencil of the first lane, not merely the equality of the aligned lanes. At depth 211 the wheel through 59 still has 124 region shapes satisfying the relaxed pair test; every one fails the exact check. The enumeration uses a marked first-lane endpoint and every legal completion, pruning only violated required reads.
- **Scope:** binary by depth 211 for consecutive odd-prime blocks of raw cap 14. Not a sharpness claim, no arbitrary-gap theorem. Distinguish a count of surviving region shapes from a count of words. This is an example of why a dyadic enclosing staircase can retain a shared phase yet lose the decisive fine-scale read.

[Proof, counts, and replay](https://github.com/eliottcassidy2000/math/blob/c22cf6e58a06b25bf581ae3314db2cbd793876a3/research/gilbreath_gap14_binary_cutoff_216_dyadic_pair_replay_20261213.md).

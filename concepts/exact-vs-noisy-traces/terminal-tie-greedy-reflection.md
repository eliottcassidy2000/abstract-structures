# Defer a reflection mark until it is needed

On a numerical right-edge fold with a prescribed terminal tie, prior sign choices preserve an integer interval around the actual value. Mark an earlier sign precisely when the reflected alternative lies in that interval. An optional early mark can narrow its side by only one; when that one unit first prevents a later collision, a mark at the later fold is at least as effective. This yields an exact linear-time unweighted decoder, with no inverse-tree enumeration.

**Countercheck:** different mark prices can make the optional early mark cheaper. Two oriented radius logs turn that version into range-minimum updates (O(t log(t+1)) for t folds). Neither decoder supplies the terminal tie. Compare [chronological tie pivots](integer-anchor-and-causal-tie-pivots.md), which explain how a fixed tie and a sufficient comparison register reconstruct a tape.

[Proof, weighted hostile, and replay](https://github.com/eliottcassidy2000/math/blob/6b405340c856b33955031198c526086bcc5b5551/research/gilbreath_terminal_tie_greedy_interval_decoder_20261215.md).

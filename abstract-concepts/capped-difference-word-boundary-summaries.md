# Capped difference words: retain both boundary words and the last violation

**Use when:** independently processed pieces must be concatenated, and the global decision is whether a nonlinear local fold has fallen below a threshold by a given depth.

For a fixed depth horizon h, retain each word’s first and last h letters and its last depth with a height above each threshold. The internal summaries compose with just one short seam fold: all depth-t crossing cones for t≤h are inside the two end words. Truncating the outer ends and taking the maximum violation depth defines an associative exact summary. Merging costs O(h²) differences and does not reload either old interior. If a violation occurs at h, the summary cannot assert where the eventual handoff occurs. A horizon increase needs more than the old summary.

**Small failure:** the words (4,4) and (0,0) each drop below 4 at depth one, but their crossing cell is 4. A list of local drop times does not compose. This is the local-update/global-read rule with literal endpoint histories rather than just a count or visibility flag. The same construction applies to any adjacent binary local map for a fixed horizon and a per-depth maximum test; only the implication from last violation to persistent cap uses nonnegative absolute differences.

[Proof and ten-million-prime Gilbreath fixture](https://github.com/eliottcassidy2000/math/blob/814c5d167b6321a34fd6b02f8da396f3308fa2c1/research/gilbreath_cap_handoff_composable_boundary_summaries_20261215.md). That fixture checks the finite left wall; the summary supplies no infinite cap-entry bound.

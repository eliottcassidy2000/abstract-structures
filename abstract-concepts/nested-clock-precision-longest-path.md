# One largest nested clock per digit is enough to optimize the profile

The [nested radius path rule](nested-primary-clock-radius-path-closure.md) implies all cap-eligible smaller clocks that agree with an anchor agree together. Passing to a compatible smaller anchor can only shrink that eligible set, so choosing anchors is a longest-path problem with no restoration of previously dropped digits. Changes within a band without radius or cap breakpoints can be postponed, giving a small graph even with huge caps.

[Exact additive-utility optimizer and 500 brute-force comparisons](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e2d968a5ffd0999486139927c4e27276c74ce7a7/sources/witt-primary-chain-optimal-digit-profile-longest-path.md). Unlike the bipartite threshold cut this uses the nested subgroup order rather than a two-coloring of conflicts; triangles are fine. It optimizes the precision profile, not the separate purchase of physical comparison edges for a fixed profile.

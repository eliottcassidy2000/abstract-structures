# An exchange slack walk is an unfolded-path traversal

[Direct decoder](https://github.com/eliottcassidy2000/math/blob/886f5fe239b5b18fc02df07d3264647b2208dae0/research/singleton-exchange-dag-direct-one-extra-probe-decoder.md): pending labels stay in strictly decreasing order. Processing the last label enqueues only larger labels, so the update word is the preorder of the tree of directed paths, with decreasing children. Count that tree on its quotient DAG. A prefix decomposes into whole subtrees and individual nodes on one boundary branch. Propagate the former counts through the graph, then add the latter just once. This preserves the full named probe inventory without the exponential walk.

A diamond is the first check: the shared descendant has two path occurrences but never two pending tokens. Keeping only the visited DAG vertices undercounts. The compact cover is not a membership test for a multi-generator monoid.

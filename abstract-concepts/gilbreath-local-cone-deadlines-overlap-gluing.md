# Local last-hot deadlines allow early cone gluing

A global cooling time is stronger than a dependency merge needs. At the first cell that sees two edits, both parents see at least one edit; there is no entirely unedited parent whose distant hot parts need tracking. A single-edit parent only needs its own cone deadline; a multi-edit parent is handled inductively. In original indices the closed safety test is separation at least two plus the larger of the two local last-hot deadlines. Original and single-edit wall traces still need separate checks.

[Exact proof and 3,615-deletion finite packing](https://github.com/eliottcassidy2000/math/blob/5f2ce03fcca2fb70970fa4a6df6a800127e0cdd9/research/gilbreath-local-last-hot-deadline-3615-deletion-packing.md). This transfers to local binary-closed systems whose dependency windows have the same two-endpoint overlap, not automatically to arbitrary high-dimensional cones.

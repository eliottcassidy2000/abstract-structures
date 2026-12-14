# One-vertex homogeneous relay

[Exact finite Hall decoder](https://github.com/eliottcassidy2000/math/blob/35c09306ffe8b9c3d22c6a17d145291f95b137d1/research/erdos600_hall_block_local_decoder_20261214.md).

For polyhedral piecewise-linear costs invariant under simultaneous sign reversal and positive scaling, split at a boundary vertex. A negative extension at boundary zero is a free witness; otherwise the trace is a finite scalar times the absolute boundary value. The scalar can be negative even when the zero-boundary flag is false. Test the flag first; retaining only the scalar without checking the zero fiber is unsafe. Independently rescaled coordinates must pass physical boundary values, not their internal gauges.

The finite Hall application pays for signed ratio defects block by block, combining exact anchored tight trees with a Monge cut. For two or more boundary coordinates homogeneity still helps, but one scalar is no longer enough; the relative magnitude and sign of the boundary coordinates may change the minimizing chamber.

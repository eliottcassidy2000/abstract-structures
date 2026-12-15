# Normalize the output, keep memberships separate

A common fresh polynomial may have unrelated witness tuples in different factor cuts. Project 11 transports the polynomial and its bounded membership, then evaluates only the common output. Homogenizing at a higher weight multiplies the raw value by the corresponding power of the homogenizer head, and the torus unit removes exactly that power. This makes the evaluated comparison coherent across allowed weights without asserting that arbitrary padding stays in a cut.

[Exact identity and pinned Lean call chain](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3e064a8e9853cf3de4500f87f14de40c099ea04a/sources/project11-normalized-output-evaluation-and-stage-weight-gluing.md). Source-controlled witness height and common Witt menus remain separate obligations.

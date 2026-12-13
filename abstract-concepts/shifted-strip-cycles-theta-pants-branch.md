# Shifted strips: cycle, wrap mark, theta branch

For a shifted two-height Gilbreath strip a<b, the row above it walks on
the finite height graph with steps a and b. Below ceiling a+b, reduce
modulo a+b: the two steps are opposite phase moves and each component
is a cycle or a piece of one. The long edge is the wrap mark. Its
individual word, not just its total winding, is the subsequent Pascal
input. Keep that word or the curried response to it.

At ceiling a+b the first duplicated residue has both old neighbors,
giving a theta graph and hence a planar pair-of-pants neighborhood.
For d=gcd(a,b) and q=(a+b)/d its three cycle lengths are q,q,4.
In the first d ceiling levels each new clone affects a different
component. The geometric branch is exact and independent of the
prime-wheel restriction. A sieve can remove walks in the resulting graph;
it does not change which integer heights permit a branch.

Use with [the first shifted strip](../concepts/guarded-computation/gilbreath-first-shifted-strip-third-drop.md)
and [cap-sixteen](gilbreath-cap-sixteen-wrap-marked-cycle.md).
This is not a Petersen identification or an unrestricted prime result.

[Proof and winding identity](https://github.com/eliottcassidy2000/math/commit/367523cd9d07a220d2643b249b357ba349dbabd3).

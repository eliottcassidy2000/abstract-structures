# A cyclic comparison bank is an endpoint cover and a connected chord family

Inputs: [balanced dyadic theta](gilbreath-balanced-theta-dyadic-parallel-repair.md) and [external endpoint on a known Gray arc](external-endpoint-on-a-known-gray-arc.md).

A closed cyclic interval of boundary vertices is exactly a collision between its bounding fault locations. A bank excludes all such intervals iff it covers all endpoints and its chords are connected by crossings or shared endpoints. A component of chords can be bypassed by another component only by staying entirely within one gap between its consecutive endpoints. For minimum cost, represent each boundary vertex by a zero-price terminal on its incident chord clique and use node-weighted Steiner tree with unit-price chord nodes.

The exact fresh-noise distance is the minimum of the smallest endpoint degree and the smallest number of reports whose deletion disconnects the chord-intersection graph. Both coordinates are necessary: losing all incident reports at one site is different from separating two covered blocks. [Proof, exact optimizer reduction, and finite replay](https://github.com/eliottcassidy2000/math/blob/b1ee101a897a11a1a0837a8b019157f1ffe2953e/research/gilbreath-cyclic-parallel-bank-intersection-steiner-criterion.md).

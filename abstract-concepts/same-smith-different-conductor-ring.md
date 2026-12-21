# Same Smith factors, different conductor ring

When a comparison embeds a finite-index order R in a product of local integer rings A, the additive Smith quotient can hide whether residue pieces are separate or joined. Compute the conductor coordinatewise using the ambient idempotents. Then read two independent quantities on R modulo the conductor: the number of reduced components and the powers of the nilradical.

In the [normalized dyadic crossed-order example](https://github.com/eliottcassidy2000/math/blob/2d373e3fa72a6165ffa8d87d983523e481f89a91/research/lagrange-hodge-mumford-dyadic-conductor-and-nilpotence.md), partial and total ramification have the same additive Smith quotient and the same 64-element conductor-ring size. One has two reduced components and a square-zero nilradical; the other has one component and nonzero cubic but zero fourth nilpotent power. The difference is multiplicative, not another integer index.

**Promotion test:** a lattice comparison only inherits this discriminator if the maps preserve multiplication and track the same ambient components. A Betti cycle lattice or a marked tournament quotient does not become a conductor ring just because its Smith data match.

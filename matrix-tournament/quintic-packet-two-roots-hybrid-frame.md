# Quintic frame: two root marks replace two packet marks

**Objects.** Five roots, and six packets of regular tournaments (equivalently the Sylow-five subgroups of the five-root symmetric group). Fix a packet P. Its normalizer is the affine group on the roots.

**Forward map.** For another packet Q, intersect its normalizer with that of P. This group has order four and fixes exactly one root. Send Q to that root. In an ordered packet triple, retain the first packet and apply this rule to each of the other two.

**Inverse.** Relative to P, each root has a unique partner packet different from P. Affine translations are transitive on both five-element sets, and the forward map is equivariant. Decode the two marks separately and preserve their order.

**Preserves.** The complete S₅ permutation, all stabilizers, cycle lengths and unramified Euler coefficients. For fixed counts F on packets and R on roots, the same frame has character F(F−1)(F−2) = FR(R−1). No quadratic polynomial in the two fixed counts separates A₅ and S₅ by its group average. [Exact proof and replay](https://github.com/eliottcassidy2000/math/blob/029b81ab4b08211aff939966e19716de36db05d0/research/ramanujan_quintic_hybrid_root_packet_frobenius_frame_20261213.md).

**Loss.** A single packet alone leaves an affine normalizer; one attached root leaves four multipliers. Dropping order on the two distinct roots retains a swap. These are finite, marked equivariances. They do not lift an integral coefficient across ramification or create a uniform p-to-7p map.

**Archive.** [Golden-quintic tournament packets and Hecke factor identity](https://github.com/eliottcassidy2000/math/blob/d3029a28b767d0f0f60575e1d0b1597966b8e977/05-knowledge/results/golden_quintic_recursive_colors_20261203/PACKET.md); [projective packet and Paley triple comparison](https://github.com/eliottcassidy2000/abstract-structures/commit/c53463abe9d5f0cd4bddeaa4768ecbe64eba73e0).

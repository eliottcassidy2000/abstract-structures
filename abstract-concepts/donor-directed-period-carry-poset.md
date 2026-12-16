# Directed phase clock and carry poset

**Carrier.** A strongly connected digraph with affine transports x_v=B x_u−ε, where ε is an integer in a marked interval.

**Fractional invariant.** The gcd g of directed return lengths gives the sharp denominator B^g−1. For widths up to B−1, all assignments are represented by marked cyclic words of length g. This removes the need to find a transitive face.

**Lost mark.** At width B, a periodic carrier can have two integral lifts of a single fractional phase. Keeping each lift bit converts the contact constraints to implications. Their strongly connected quotients form a poset; admissible lifts are its upper sets after the pinned zeroes propagate. The one-hot digit orbit can separate any two vertices in the same phase. In contrast aperiodic strong carriers cannot split until width B+1.

**Boundary.** On a full strong tournament the minimum width for three states is 2B+1 even with a fixed orientation. For sparse carriers phases can solve this sooner. Neither this chart nor its carry poset is the full Lean gate or an absolute shtuka. [Proof and explicit witness](https://github.com/eliottcassidy2000/math/blob/30d9eaa5e61e6994b43ca6309e37a1cb156763ec/research/fermat-donor-period-carry-poset-and-three-state-cutoff.md).

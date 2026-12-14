# Shore strands: local cancellation and shared marked charge

[Proof and 3,225 exact checks on math/main](https://github.com/eliottcassidy2000/math/blob/a0c51abc463e7bd340edeec88950c13baf61f4df/research/ramanujan_erdos600_composite_modulus_strand_support_20261214.md) · [Earlier Catalan mass card](catalan-fibre-mass-residue-minimum-frustration.md)

**Objects.** The marked quotient records unsigned edge sums and a vertex total. Forget the total but remember the kernel. Prune leaves in the unmarked quotient; on each degree-two strand the edge directions alternate up to sign. A strand of order t leaves at most t−1 individual terms; its extracted zero-unmarked-sum blocks each use at most t edges. Blocks retain their marked charge, and all strands together have at most k−1 blocks if the mass kernel has size k. Nonnegative edge losses are enough. The O(m) leading cycle-rank coefficient is uniform in the factorization of modulus m.

**Independent probes.** [The component limit](https://github.com/eliottcassidy2000/math/commit/409f69da864a478dde11e23ead6ab681dca971c6) bounds the number of *active components*. This card bounds *edges within and across components*, including one connected core. For [several weighted quotas](https://github.com/eliottcassidy2000/math/commit/88c14d97c3f1e74d23014e5f3b62d68b2b3caff9), the same proof replaces k−1 by D(K)−1, where K is the kernel of forgetting all quotas and D is its Davenport constant: disjoint blocks are a zero-sum-free sequence in K. Its exponent divides m and it has at most as many generators as there are quotas. No splitting of the marked module is used. For a p-primary K the sum of invariant-factor orders minus one per factor gives the sharper exact group bound.

**Outside method.** [Alford–Granville–Pomerance, Theorem 2](https://math.dartmouth.edu/~carlp/PDF/paper95.pdf#page=4) supplies the generic composite bound for K; using it on the entire marked quotient forgoes the special geometry of bivalent strands.

**Missing piece.** This does not justify a flexible shore chart for unrestricted Erdős #600. Inside one connected core, test whether branch relations reduce the coefficient from strand count to cycle rank.

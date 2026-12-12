# Sharp deterministic dyadic fan redundancy at Mersenne orders

**Exact scope.** Let n=2^k−1 with k≥3. Start with the cyclic-interval four-port probe bank and read only the first informative dyadic orientation digit. Exactly k extra *legal fans* are necessary and sufficient for correcting two arbitrary bad readings, when an augmentation consists of pairing the old fans with the new ones (even allowing every new–new pair). The explicit bank uses kn new reads and no probabilistic selection or doubly regular reference. This is a sharp count of additional fans in this architecture, not a lower bound on the number of individual extra readings for arbitrary adaptive designs.

This extends the [cyclic interval / actual tournament decoder](https://github.com/eliottcassidy2000/math/blob/3266c0d75555dc3fca546198fe0ce37ecb1f521e/05-knowledge/results/four_port_trace_decoder_sharp_dyadic_precision.md), and sharpens the logarithmic [dyadic fingerprint criterion](https://github.com/eliottcassidy2000/math/blob/97e72e95016013773f4757dad168fa446ca7d2cd/05-knowledge/results/four_port_trace_decoder_sharp_dyadic_precision.md) at these orders. The [constant-size exact-valued bank](https://github.com/eliottcassidy2000/math/blob/cd5ec03d365cdbadb6503fc76a0f77509fd8e94b/05-knowledge/results/hadamard_two_error_four_port_probe_bank_20261212.md) observes a different alphabet.

## Coordinates and an explicit balanced construction

Write n=2m+1 and work over F_2. The old fan indicator p_i is the length-m interval starting at i on Z/n, so the base board of normalized difference readings is M=P H P^T. Here H is the binary flip matrix of two regular tournaments. P acts invertibly modulo the constant vector: on any nonconstant nth root z the interval polynomial is (1−z^m)/(1−z), nonzero since gcd(m,n)=1. Thus M runs through every even-degree graph as a difference of actual inputs: the corresponding H is even-degree, and separate Eulerian orientations of H and its complement give two regular tournaments differing precisely on H.

A new indicator y is equivalent modulo constants to P^T u. The old–new differences are M u. Constants in u and y do not affect these differences. For k separate columns y_U, stack the corresponding coefficients u into a single vector of field elements.

Choose a primitive element theta of F_(2^k) and put Y_i=theta^i. For each of the k binary basis coordinates the support among the nonzero field elements has size 2^(k−1)=m+1. Thus the complement of that coordinate support is a legal size-m indicator for the new fan. In the quotient this complement is just the same coordinate of Y.

The coefficient field-vector U_i can be chosen to be c theta^i, where c=(sum_(j=0)^(m−1) theta^(−j))^(−1): indeed (P^T U)_i=sum_j U_(i−j)=Y_i. The multiplier c exists since theta has order n coprime to m. The coefficient fingerprints U_i are therefore *all distinct*. They realize every nonzero k-bit word, with the correct legal weight in each physical fan. This is a cyclic finite-field construction, not an assertion that an arbitrary fingerprint ordering is compatible with legal fans.

## Exact distance and lower bound

A nonzero difference with fewer than five old changed readings is a triangle or a square, because its old support is a simple even-degree graph. For a triangle, M u=0 for every u precisely when all three fingerprints coincide. For a square this happens precisely when opposite fingerprints agree in both pairs. Thus a bank works exactly when all fingerprints are distinct except possibly one class of size two. If a circulation is exposed, some M u is nonzero and has even weight, as 1^T M=0. The triangle therefore has at least five changed readings and the square at least six. Other supports already have five changed old reads. Nearest-word decoding (or enumerating supports of up to two errors and solving the remaining linear equations) gives the conclusion.

If the fingerprint condition fails the hidden triangle or square is attainable on actual regular inputs by the Eulerian argument. It remains hidden even on extra–extra pairs, which read u^T M v. With r extra fans the condition requires 2^r≥n−1. At n=2^k−1, k≥3 this is exactly r≥k.

## Replay

Over F_2 the backward shift L on n coordinates satisfies
f(L)(L+L^(m+1))=I+J, where f(z)=1+...+z^(m−1) and J is the all-ones matrix: multiply through or sum two disjoint intervals omitting coordinate zero. Hence for the zero-sum field-vector Y a direct replay is U_i=Y_(i−1)+Y_(i−m−1). Enumerating successive powers of x modulo x^k+x+1 at k=3,4,6,7 and x^5+x²+1 at k=5 checked all 243 fingerprints across n=7,15,31,63,127: full field orbit, every legal weight, exact interval convolution, no collisions. All mathematical conclusions above follow uniformly from the proof, not from the replay.

**Next test.** At arbitrary odd orders, the combinatorial lower bound is still ceil(log2(n−1)). The remaining problem is to construct that many almost-injective fingerprint bits whose images under the interval convolution all have legal weight. Truncating the finite-field orbit need not preserve this condition.

## Sharp three-error refinement

For the explicit Mersenne fingerprints, using all base and base–extra pairs but no extra–extra pairs, the minimum distance is **exactly seven**, so the same k fans also correct **three** wrong reads. The count k is still necessary by the two-error obstruction.

To prove the stronger distance, a triangle on three distinct binary fingerprints must vary in at least two bit coordinates, each changing exactly two extra comparisons. Its distance is at least 3+4=7. In a square each of the two opposite fingerprint differences is nonzero; each is read twice, so the distance is at least 4+4=8. Any even-degree support with five or six edges has a degree-two vertex: otherwise every active vertex has degree at least four, and a simple graph would require at least five active vertices and ten edges. At that vertex the two neighboring fingerprints differ, so some extra column changes at least two comparisons by even parity. This gives distance at least 7 for supports of five or six edges. Larger supports already contribute seven base differences. For equality use a triangle on fingerprints 100, 101, 110 (pad with zeros for k>3); these all exist and vary in only two coordinates. Every base triangle is attainable on actual regular tournaments by the Eulerian argument. No bank with this particular set of base–extra comparisons can therefore guarantee correction of four arbitrary errors. Extra–extra comparisons are not covered by this last impossibility claim.

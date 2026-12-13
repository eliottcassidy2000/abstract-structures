# Cycle type versus a closed switching sign

**Exact dictionary.** A permutation's ordinary cycle type and its full table of fixed cyclic-order counts determine each other. The inversion is triangular on divisibility: the new coefficient for length k is Euler's phi(k), after subtracting contributions from proper divisors.

**What the quotient loses.** In an alternating group, a split conjugacy class is not recovered by ordinary cycle data. Splitting the cyclic-order probes themselves into alternating orbits helps only for a cycle of length k or type (k,1) with k an odd square. The hidden sign is the Jacobi symbol of the change of cyclic generator.

**A geometric repair in a different carrier.** On the projective Paley switching frame, a product of four arrows along successive orbit positions cancels the choices of signs of the frame representatives. The sign is chi(1−tr(G)^2) for a determinant-one lift G. This separates the two order-five A5 classes on twelve vertices although no cyclic-order register on the five natural letters separates them. It does not in general recover the whole lift trace; it is a single quadratic-character test. The repair needs neither a fixed root nor an external orbital label.

**Limits.** These are identities for a single finite marked action. Distinguishing classes does not itself control zero multiplicities or supply a common Frobenius frame across primes.

- [Divisor inversion and the odd-square exception](https://github.com/eliottcassidy2000/math/blob/08f262ba7c92db082b8a5e3891918e96b19501f7/05-knowledge/results/cyclic-order-frobenius-register-square-class-split.md)
- [Closed quadrilateral identity and minimal local sign read](https://github.com/eliottcassidy2000/math/blob/985eaf916b4773c49b7ab0394ba7e0b22b15fd46/05-knowledge/results/a5-switching-frame-quadrilateral-splits-order-five.md)

**New exact stress test at 27.** A coefficient-field automorphism preserves the whole switching frame but can move the acting conjugacy class. The six order-13 classes form two intrinsic packets, each containing three classes. In characteristic three the first four consecutive moving positions have identical possible marked switching boards in both packets. The quadrilateral on positions (0,1,2,4) distinguishes the packets, reaching the intrinsic ceiling with a sharp fifth time slot. [Proof and norm calculation](https://github.com/eliottcassidy2000/math/commit/a8632347b9e6dbfc732c3745f6f2e95b459b5bcb).

**Split type versus number of reads.** Short-offset even loops can forget whether eigenlines exist, but the number of signs need not grow with characteristic. Compare two triangles whose orbit gaps are related by a factor of p. Their product is the discriminant character, as odd rescaling retains the new factor and even rescaling cancels it. [Six-edge proof](https://github.com/eliottcassidy2000/math/commit/c32c7e10108e74f3fe50d13271b37dd858682b9f).

**How many names to pull back field classes?** Three individual points are not enough over an odd nontrivial extension, but a suitable unordered four-set is. On a bad generator set, a field automorphism of order three matches a cross-ratio reordering, and the residual stabilizer is A4. An equivariant refinement needs three mark states; the three pairings suffice. At 27 the generating four-sets form one good and two bad full switching orbits. [Proof and exact distinction from projective shapes](https://github.com/eliottcassidy2000/math/commit/70895f21ffeaaf203336efcb996eaacf7d023024).

# A cube-root criterion gives sharp Schur packing without an orbit search

The [fiberwise mixed-prime lift](https://github.com/eliottcassidy2000/math/blob/1ab02759b9397772385581746e1c7b3b43b4c429/research/satake_mixed_prime_schur_orbit_lift_and_delayed_doubling_20261214.md) uses a base matching in the odd doubling-orbit quotient. A sufficient arithmetic test produces such a matching directly:

**If p≡1 mod 3 and the order h of 2 mod p is odd and not divisible by 3, then the nonzero doubling orbits modulo p have a perfect Schur matching.**

Indeed take a primitive cube root ζ in F_p^×. Its class in Q=F_p^×/<2> has exact order three because 3∤h. Its multiplication partitions Q into triples, and |Q| is even since h is odd. The sign class [−1] has order two, lies outside the cube-root subgroup, and pairs up those triples of classes without fixed points. In each six-class packet with representative a choose the two literal additive triples
```
a + aζ = −aζ²,
−a − aζ = aζ² .
```
The six labels are in the six distinct Q classes of the packet. Thus the matching is explicit with no search over Schur hyperedges. This applies to 31 and 127, and also to 223 (doubling order 37, as 2^37=1 mod223 and 37 is prime). It does not assert the criterion is necessary if 3 divides h.

Consequently if every odd-order divisor stratum of g contains a prime meeting this test, all odd doubling orbits are covered; the mixed lift gives exact cap-three/cap-four optimum (m+1)/2−O(g)/6. In particular one may freely combine powers of any primes satisfying this arithmetic test, and primes at which doubling has even order contribute no odd strata. The delayed-order case still works by the fiberwise lift. This is a local finite route construction, with no conjecture about the distribution of primes satisfying the order condition.

# Capped five-site residue collisions spend physical span

Split the raw four half-gaps into two outer pairs. The cap makes their first-difference heights differ by at most four, so the pair holding the maximum W contributes (2W) minus its difference and the opposite pair contributes at least its difference plus two. This prices total span, not merely the [maximum individual gap](https://github.com/eliottcassidy2000/math/commit/cc6f2d40b91ca8ea712f38999a6c9f443da96836). The middle comparison cancels in the half-apex parity.

At prime-site modulus M a power of two, the sharp formal span is 2M. Both equality shapes cover mod 3, so five primes above 3 require at least 2M+4. The 500-million census excludes opposite apices modulo 128 and 256 only for the finite checked range. Combine the span with the [signed-difference key filter](https://github.com/eliottcassidy2000/abstract-structures/commit/3156d9e3ca5127c1ec1f72478fafb529c03ec389). This is not a statement about the prime-3 apex.

[Proof and scan replay](https://github.com/eliottcassidy2000/math/blob/2792fe483b804803cb7878d3399658d3abb63bae/research/ramanujan_gilbreath_five_prime_span_barrier_and_scan_20261214.md).

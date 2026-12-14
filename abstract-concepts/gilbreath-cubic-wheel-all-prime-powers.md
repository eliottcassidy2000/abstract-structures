# The cubic Pascal wheel has no extra image holes at prime powers

Extend [Hadamard's squarefree wheel computation](https://github.com/eliottcassidy2000/math/blob/cdc20614b380cea65454bdc5bf33790e092bc906/research/hadamard_gilbreath_cubic_wheel_exact_fibers_20261214.md) for F(x)=x²(x+1). For every prime p and e≥1,

    image(F mod p^e) = inverse_image(image(F mod p), reduction mod p).

Thus every hitherto occupied residue fills all its higher lifts. The result concerns the full value set, or any prefix that runs through all indices modulo the modulus. It does not say that all the individual roots lift, nor that a short prefix fills an entire fiber.

**Proof.** Every nonempty fiber mod p contains a simple root. For p≥5 this holds automatically unless the polynomial F(x)−a has a repeated root. In that case a critical point is either 0 or −2/3. At the first critical value, −1 is the simple root. At the second, 1/3 is the simple root, because the roots sum to −1 and the repeated root is −2/3. The repeated root cannot coincide with the simple one in those characteristics. Modulo 2 the only value is 0 and the index 1 has derivative 1. Modulo 3 the values are 0 and 2 and the indices −1 and 1 have nonzero derivatives, respectively. A simple root lifts to any specified target in that residue class: at step r, adding p^r t to the root changes its value modulo p^(r+1) by p^r t F′(x). There is exactly one choice of t in F_p. Induction finishes.

Consequently for any modulus M the full image has size

    ∏_(p^e || M) p^(e−1) ν_p,

where ν_p is Hadamard's prime image size. In particular, avoiding zero mod p in every translated value tests primality admissibility: it is NOT the same as avoiding zero mod M. If instead testing whether a translated cubic has no solution equal to zero modulo M, its exact fraction is 1−∏(ν_p/p); unlike the product of individual avoidance fractions, this permits a solution at some primes but not all. Raising exponents does not change either fraction for the full value set.

The distinction is integral: at a critical value a repeated-root sheet may fail to lift, yet the simple sheet guarantees that the unmarked image lifts. One needs to keep the named root if using a prime-power test to detect the defect.

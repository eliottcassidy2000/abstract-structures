# The rational cutoff is also the exact integral cutoff

The [rational norm test](https://github.com/eliottcassidy2000/abstract-structures/blob/f2a83a2713125c1e0d46922d5601c3be44b3ed57/research/quaternion-rational-height-floor-local-prime-cutoff.md) found that, for s≥3 and positive odd B, a rational coefficient in Q(ζ_(2^s)) of relative norm B exists exactly when every prime p≡−1 mod 2^s has even valuation in B. In fact **every** admissible integer has an integral coefficient at that very rung. No class-number hypothesis is needed.

For primes p≡1 mod4, the classical two-squares theorem gives a Gaussian coefficient of norm p. For p≡3 mod4, put L=p+1=2^v d with d odd and v≥2. The [negacyclic Paley determinant proof](https://github.com/eliottcassidy2000/abstract-structures/blob/04b5e7ee6825a47e82f6b18df94257d9de544feb/research/mersenne-paley-negacyclic-integral-height-floor.md) applies unchanged to this L: 2L divides p²−1; gcd(2L,p−1)=2; and the projective ordering has quadratic sign −1 at wraparound. Consequently its marked row w(X) has

    w(X) w(X^−1) = p in Z[X]/(X^L+1).

The one place Mersenne primality was used before was identifying X^L+1 with a single cyclotomic polynomial. That identification is unnecessary: ζ_(2^(v+1))^L=−1 because d is odd. Evaluating at that root gives an algebraic integer of norm p. Equivalently fold the L entries into 2^v signed buckets using w_{r+2^v j} with alternating sign (−1)^j. If p is required to an odd power and is admissible at s then v<s, so this witness already lies in the specified rung. Even powers of any prime are simply norms of rational integers. Multiply these witnesses for B.

Necessity is the inert-prime even valuation test from the rational proof. Thus the exact first rung is max(3,1+max v₂(p+1)), over the odd-multiplicity primes of B (empty maximum zero), **even with the integral restriction**. In particular a Mersenne tape B=2^n−1 attains the real lower bound √B there, whether B is prime or composite; for instance norm 511 attains it at ζ16. At every larger rung it still attains it. This does not compute the optimal height below that rung, where the prescribed congruence may allow a larger norm. It neither assumes nor constrains the number of Fermat primes.

The fold keeps the ordered wrap sign, not just the ordinary correlation. Compare the tournament character-orbit registers and marked phase-shift tests: a scalar norm is reached here by composing the actual marked coefficients before forgetting the phase.

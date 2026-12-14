# A shifted-cube wheel hides a two-digit carry in its discriminant

Compare [the optimal cubic wheel](https://github.com/eliottcassidy2000/math/blob/4b7e71cf8308e9c30829ad95d1c6a7cfb8d4e6e0/research/hadamard_gilbreath_minimum_span_optimal_cubic_wheel_5005_20261214.md) and [the simple-root lifting rule](gilbreath-cubic-wheel-all-prime-powers.md). A cubic that optimizes a split-prime wheel by reducing to a shifted cube has a *triple* critical fiber mod p, so the simple-sheet explanation does not apply to that fiber.

Let p>=5, normalize by translation and multiplication by a unit, and write the cubic as f_u(x)=x^3+ux with u in pZ_p. Put g=gcd(3,p−1), and let μ(u) be the Haar measure of its image. Every nonzero occupied residue has a simple root, so all such target classes contribute A=(p−1)/(gp). The zero target class requires x=pz; on that class

    f_u(pz)=p^3 z^3+p u z.

If v_p(u)=1, the image there is p²Z_p, since pz³+(u/p)z has a unique simple root for every target at each level. If v_p(u)>=2, the image there is p³ image(f_(u/p²)). Consequently

    μ(u)=A+p^(−2)                    if v_p(u)=1,
    μ(u)=A+p^(−3) μ(u/p²)             if v_p(u)>=2,
    μ(0)=A/(1−p^(−3)).

This is also a finite image-set recursion: use the complete preimage of the nonzero cube classes and the scaled image of the remaining chart, reduced at the requested precision. The terminal case u a unit has all lifts of its occupied residues: a repeated-root fiber of a depressed cubic with unit linear term has a second distinct simple root.

In Hadamard's optimizing example the split primes 7 and 13 divide D'=−7·13·337 exactly once. Away from 2,3 and the leading coefficient, the linear coefficient after depressing the cubic differs from D' by a unit (the discriminant of the quadratic derivative differs by a unit). Hence at 7 and 13 the translated critical-target class has precisely a single surviving next digit out of p, and no further defects. This strong difference is not seen in the original prime wheel, which only tests avoidance modulo p. The recurrence is about root/image lifts, not a primality or consecutive-gap assertion.

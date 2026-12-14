# The square-root loss is nearly forced for the entire four-ramp norm family

The [four-ramp all-cap construction](https://github.com/eliottcassidy2000/math/blob/ead082404326d9e9dab447d1a0028cbb9e248313/research/gilbreath_four_ramp_dilated_pell_all_caps_20261214.md) uses a scaled Pell subfamily and gives a deficit O(sqrt(B)). Its lower bound applied only to that subfamily. The exponent 1/2 is already forced by the full integral norm condition, before imposing any small-wheel restrictions.

Take B=2X with N≤X≤2N. In the two-equal-peak, movable-middle-valley geometry, allow **every** integer solution 1≤v<a≤X and w²+v²=2a². Its deficit from 2B is Δ=4(X−a)+2v+2. For 1≤d≤N/2 the number of caps X in this dyadic interval with some such solution and Δ≤d is at most

    O(d² log²(2d)).

In particular some cap in every sufficiently large dyadic interval has deficit Ω(sqrt(N)/log N), even with all norm solutions allowed. No estimate O(B^(1/2−ε)) can hold uniformly **within this norm template**. Indeed if d=N^(1/2−ε), the fraction of caps covered tends to zero. This neither rules out log improvements nor proves a lower bound for admissible four-ramp words using a different arithmetic mark.

## Count ideals, not just one Pell orbit

Fix a possible valley v≤d/2. The mark w+a√2 has norm −v² in R=Z[√2]. The ring is norm-Euclidean: round both rational coordinates of a quotient to the nearest integers. Then |u|,|z|≤1/2 and |u²−2z²|≤1/2. Factorization in R is therefore unique up to units, or equivalently count its principal ideals. There are at most τ(v²) ideals of norm v². For a rational prime with valuation e in v, in the split case the two prime ideal exponents must sum to 2e, giving 2e+1 options; for inert or ramified primes there is only one option. Multiply over the rational primes.

For Δ≤d we have a≥N−d/4≥7N/8, and we may take w≥0. Then the positive real value of w+a√2 lies in [sqrt(2)·7N/8, 4sqrt(2)N]. A fixed ideal has only O(1) eligible generators in that interval, uniformly in N and v. To see this without assuming a fundamental-unit formula, divide each generator by one chosen generator there. The result is a unit in a fixed interval bounded away from zero and infinity, and its conjugate is its reciprocal up to sign. Both coordinates in the integral basis are therefore bounded, so only a fixed finite number of units occur. This includes every primitive Pell orbit for that v and every imprimitive one.

Finally, τ(v²)≤d₃(v), since 2e+1≤(e+1)(e+2)/2 prime by prime. Summing the three-divisor function through d gives O(d log²(2d)) by the elementary harmonic estimate on ordered triples with product ≤d. Each half-peak a from these marks covers only O(d) integer caps: a≤X≤a+d/4. The union bound proves the stated estimate, without making the covered intervals independent.

The proof uses the same [marked norm](https://github.com/eliottcassidy2000/math/blob/45e94da926758490805b2a5dba6ec5c5f2cf5b/research/gilbreath_four_ramps_pell_hasse_cold_delay_20261214.md) that protects opposite quadratic centers. It shows that searching more Pell orbits won't improve the power of the all-cap error; an improvement by a fixed power needs an admissibility mechanism outside this particular norm equation.

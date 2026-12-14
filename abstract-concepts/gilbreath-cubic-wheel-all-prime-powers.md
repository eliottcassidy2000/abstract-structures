# The cubic Pascal wheel has no extra image holes at prime powers

Extend [Hadamard's squarefree wheel computation](https://github.com/eliottcassidy2000/math/blob/cdc20614b380cea65454bdc5bf33790e092bc906/research/hadamard_gilbreath_cubic_wheel_exact_fibers_20261214.md) for F(x)=x²(x+1). For every prime p and e≥1,

    image(F mod p^e) = inverse_image(image(F mod p), reduction mod p).

Thus every hitherto occupied residue fills all its higher lifts. The result concerns the full value set, or any prefix that runs through all indices modulo the modulus. It does not say that all the individual roots lift, nor that a short prefix fills an entire fiber.

**Proof.** Every nonempty fiber mod p contains a simple root. For p≥5 this holds automatically unless the polynomial F(x)−a has a repeated root. In that case a critical point is either 0 or −2/3. At the first critical value, −1 is the simple root. At the second, 1/3 is the simple root, because the roots sum to −1 and the repeated root is −2/3. The repeated root cannot coincide with the simple one in those characteristics. Modulo 2 the only value is 0 and the index 1 has derivative 1. Modulo 3 the values are 0 and 2 and the indices −1 and 1 have nonzero derivatives, respectively. A simple root lifts to any specified target in that residue class: at step r, adding p^r t to the root changes its value modulo p^(r+1) by p^r t F′(x). There is exactly one choice of t in F_p. Induction finishes.

Consequently for any modulus M the full image has size

    ∏_(p^e || M) p^(e−1) ν_p,

where ν_p is Hadamard's prime image size. In particular, avoiding zero mod p in every translated value tests primality admissibility: it is NOT the same as avoiding zero mod M. If instead testing whether a translated cubic has no solution equal to zero modulo M, its exact fraction is 1−∏(ν_p/p); unlike the product of individual avoidance fractions, this permits a solution at some primes but not all. Raising exponents does not change either fraction for the full value set.

The distinction is integral: at a critical value a repeated-root sheet may fail to lift, yet the simple sheet guarantees that the unmarked image lifts. One needs to keep the named root if using a prime-power test to detect the defect.


## Exact marked defect at every odd prime

For p≥5 and c in {0,−2/3}, translate about the named critical point. The exact local shape is

    F(c+h)−F(c)=h²(u+h),   u=3c+1 ∈ {1,−1}.

The same formula applies to c=0 at p=3. On the marked sheet h in pZ_p, define w=h sqrt(1+h/u), taking the square root congruent to 1 mod p. This is a bijection on pZ_p, compatible with every finite reduction. For fixed w and h mod p^r, the next digit of h changes w by the same next digit mod p^(r+1): after expanding, the extra derivative contribution from the square root is divisible by p. Equivalently use the unique square-root lift and the congruence w(h+p^r t)≡w(h)+p^r t mod p^(r+1). The named sheet is therefore exactly a square map multiplied by u, not just a second-order approximation.

For a target y with y≡F(c) mod p, put D=(y−F(c))/u. The number of lifts x congruent to c mod p at level e≥1 is:

- p^floor(e/2) if D=0 mod p^e;
- 2p^s if v_p(D)=2s<e, s≥1, and the first unit digit is a nonzero square;
- 0 otherwise.

The first case is divisibility of w by p^ceil(e/2); the second divides out p^(2s) and uses the two simple unit square roots at precision e−2s, with s free digits. Relative to all targets congruent to F(c), the limiting fraction supported by this named sheet is 1/(2(p+1)): the unconditional measure is the sum over s≥1 of (1−1/p)p^(−2s)/2, then divide by 1/p. Yet every one of these target lifts has a preimage on the simple sheet. This gives an exact quantitative instance of information preserved by a marked chart and erased by the unmarked wheel.


## The two dyadic critical sheets

Modulo 2 the critical points merge, but modulo 4 they are distinct. The even inputs split into the two charts x=c+h for c=0 or −2/3 and h∈4Z_2. Again D=(F(x)−F(c))/u=h²(1+h/u), u=3c+1=±1. For h=2^s t with s≥2 and t odd, D has valuation 2s and its unit part is 1+2^s modulo 8. This is 5 for the first shell s=2 and 1 from the next shell onward. Conversely every unit in that class occurs. On either input class t=1 or 3 mod 4, the map t↦t²(1+2^s t/u) is a bijection onto the class 1+2^s mod 8: its derivative has valuation exactly 1, and a change 2^r b at r≥2 changes the output mod 2^(r+2) by precisely 2^(r+1)b. Thus each supported noncritical 2-adic output in a chart has exactly two roots there, one in each class of t; the chart's critical value has the singleton h=0.

Each chart has image measure Σ_(s≥2) 2^(−2s−3)=1/96 in Z_2, and the two images are disjoint, since they are congruent respectively to 0 and 4/27 modulo 16. Therefore the exact fraction of even targets supplied by the even-input sheets together is 1/24. The odd-input sheet still fills all even targets by the simple-root argument. The leading dyadic shell is not obtained by naively replacing odd-prime squares with dyadic squares: it is the unit class 5, not 1.

## At 2: two different marked critical sheets in the same even chart

[Exact dyadic lift counts](https://github.com/eliottcassidy2000/math/blob/d14ac982237fe3d32443f63a16c91eff55ab32b3/research/gilbreath_cubic_dyadic_critical_sheets_exact_20261214.md) split the even source into the two classes modulo 4. On either class the nearest critical shell has normalized odd unit 5 modulo 8; deeper shells have unit 1. The two target images are disjoint, each of absolute Haar mass 1/96. Together they account for 1/24 of the even targets. The odd source still supplies a unique lift of every even target, erasing both defects in the unmarked image.

**Shortest dyadic full-image windows.** At modulus M=2^e, e≥3, the full unmarked image is already attained in M−2 labels from zero, or M−3 at an optimal free start. Every shortest cyclic window omits a triple centered on an odd index z with an even preimage of F(z); the two marked images determine the exact number of such starts. Their fraction tends to 1/48. [Exact counts and proof](https://github.com/eliottcassidy2000/math/blob/92e92b14fcf3d62964c1d7228971218015bb9e63/research/ramanujan_gilbreath_cubic_dyadic_shortest_full_image_window_20261214.md).

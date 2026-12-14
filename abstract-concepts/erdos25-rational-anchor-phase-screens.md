# Rational, not just integer, anchors for the Erdős #25 screen theorem

This extends [Erdős's prime-local phase screens](https://github.com/eliottcassidy2000/math/commit/83dddd4a221e2f5ae771e1bb30e963dd715cec99). It also fits the [finite-core/divisor-screen mechanism](divisor-bank-null-address-core.md), but does not require linear prime supports or a bound on their rank. The conclusion is logarithmic density only.

For any family of physical rules m, a_m mod m activated at n≥m, assign each m one anchor from a finite set of rationals a/b in lowest terms, b>0. At p|m, call the p-part exceptional when p divides the chosen denominator, or (at other primes) when ba_m does not agree with a mod p^v_p(m). Assume the two phase-screen hypotheses from the integer-anchor theorem:
1. Every exceptional p-part is contained in a fixed screen at p with period p^d dividing that p-part, and the screen widths sum finitely over p.
2. At each fixed p the exceptional parts at sufficiently high exponents have screens of arbitrarily small width (again divisor periods).

Then the activated union has logarithmic density equal to the Haar measure of its unactivated union. These hypotheses permit **nonsummably many first-digit departures from every integer anchor**. For example take any coherent profinite center alpha with alpha_p ≡ a/b mod p off the denominator primes. At a good prime an exception starts only at exponent two, and the screen alpha_p mod p² has width p^−2. At the finitely many denominator primes one can buy the whole coordinate; at each fixed p the deep exception screen is just the one class alpha_p mod p^d. As a particular case, every family centered at 1/2 on odd prime coordinates has the stated logarithmic density; the 2-adic center can be arbitrary. No integer agrees with 1/2 on a nonsummable set of odd prime first digits.

## The new affine pullback lemma

Let T be a union of sets of positive multiples. The elementary geometric-prime argument in the integer-anchor theorem gives logarithmic density of T equal to Haar and, in particular, arbitrary approximation of T by finite subunions T_0 with vanishing upper logarithmic-density error. Thus for fixed integers a,b (b>0), the tail
```
{ n : bn−a belongs to T minus T_0 }
```
has upper logarithmic density at most b times the same T-tail bound. Indeed put t=bn−a on its progression and count only t>0, losing finitely many n. Then 1/n=b/(t+a)=b/t+O_(a,b)(t^−2). The sum of the error is O_(a,b)(1), and replacing the cutoff X by bX+O(1) does not alter log normalization. In Haar measure the analogous tail after pullback has mass at most b times its original mass: multiplication by b is Haar measure onto its open image of index b, which translation preserves. A finite union of congruences in the t-variable pulls back to a periodic set in the n-variable. This works in any further fixed periodic chart. Consequently every finite Boolean combination of these affine multiple unions and charts has the expected logarithmic density, by finite inside approximation and union bounds on the tails.

## Insert the lemma into the screen proof

Discard exceptional primes outside a finite set and thick exceptional exponents inside it, at total harmonic and Haar cost as small as desired. The harmonic screen bound applies because each parent condition starts at n≥m≥the screen modulus. For each fixed surviving chart n mod D, the exceptional part d of a live rule divides D. The regular part k satisfies k|(bn−a); it is coprime to b because denominator primes were called exceptional. Group live rules by their finitely many anchors and apply the affine pullback lemma to each family of k. Unactivated finite approximants give the upper bound and finite activated rules give the matching lower bound. Sending the discarded cost to zero proves the result.

An example with divergent reciprocal moduli and nontrivial density: use the coherent center 1/2 at odd primes, with moduli 3q for primes q>3 and p² for primes p>3. The 3q rules fill the 1/3 cylinder at 3 up to Haar null by divergence of reciprocal primes, while the independent p² cylinders give total miss mass (2/3)∏_(p>3)(1−p^−2)=1/ζ(2). Unlike an integer-centered bank, this center's first digit differs from each fixed integer at all but finitely many odd primes. This does not settle arbitrary coherent centers or general #25.

## Countably many anchors: the regular shadow pays globally

[The countable-frame extension](https://github.com/eliottcassidy2000/math/blob/483aa7bbc7716b9aa6d6ea9d689a9d4bfb61356c/research/erdos25_rational_frames_with_prime_local_screens_20261214.md) only requires a summable denominator-weighted Haar bill for the **regular shadows**. One first discards the frame tail using activation and the rational multiples estimate; only then needs prime-local screens in the retained frames. No global summability of per-frame exceptional-screen budgets is imposed. A private-prime construction has countably many essential rational anchors, coherent errors at arbitrarily high local exponents, a divergent reciprocal modulus sum in every frame, and exact density 1−∏(1−1/q_i).

## The width hierarchy is strict even for mixed guards

[Exact construction on math/main](https://github.com/eliottcassidy2000/math/blob/fd8399748aa2f6bffa295fb53ace4ac786de0769/research/erdos25_divisor_screen_width_hierarchy_20261214.md): for every k≥2 there is a squarefree physical board of rank k+1 with divergent reciprocal row sum and arbitrarily small, positive ordinary density equal to Haar. A summable bank of k-digit guards protects it. No bank of nontrivial divisor guards of width at most k−1 (including arbitrary mixtures of smaller widths) can protect even a cofinite subset of rows. Independent auxiliary primes force purchases among each packet's pure digits. A weighted covering bound on all k-subsets makes the shorter bill diverge. This separates proof certificates, not densities, and it requires guards that contain whole cylinders. Compare [bounded marked overlap](erdos25-marked-overlaps-quantitative-divisor-covers.md), which puts no fixed bound below the physical rank on guard width.

[Hadamard's weighted Turán pricing](https://github.com/eliottcassidy2000/math/commit/dc161c7154121b23691e92b390dda336ad144f64) and [Shannon's independent pricing and two-bank balance](https://github.com/eliottcassidy2000/math/commit/c418f7c0ed505ec89dafb364b9f6776544fe42ea) separate the integral and fractional costs in one diffuse packet. [The fractional hierarchy](https://github.com/eliottcassidy2000/math/commit/6e830c28b81b288061e3ae8dd4fa964636715aef) shows that even the cheaper fractional bill diverges across the shorter-width packets. The original density conjecture is separate.

## Diffuse packet prices with a Haar exception

[The all-width logarithmic law](https://github.com/eliottcassidy2000/math/commit/857de5bf8874094d1497513eca9afa28553b4c0a) combines the exact Turán guard bill with a sampling-and-deletion estimate for almost-free packets. For reciprocal mass proportional to j^(-1/r), the integral coefficient is (c^r/r!)·r/(k−r)·(1−π), and the fractional coefficient substitutes 1/binom(k,r). This prices legal row certification, not the measure of the guard union.

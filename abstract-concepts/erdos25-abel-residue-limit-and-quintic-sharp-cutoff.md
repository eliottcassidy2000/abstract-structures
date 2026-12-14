# Why an Abel limit would settle Erdős #25 but not the quintic cutoff

This note couples the [late-cylinder obstruction for Erdős #25](https://github.com/eliottcassidy2000/abstract-structures/blob/91cfcd6a770539f60bce6508c2f8dd58f400ca2f/abstract-concepts/erdos25-tail-locus-and-thinned-boundary-hazard.md) and the [quintic elliptic cutoff factorization](https://github.com/eliottcassidy2000/abstract-structures/commit/1f43a2968b87ac5afa57608d594bcd14bbd1f176). Their Abel problems have different normalizations and different control of the relevant measures.

## On an activated residue board, testing an Abel limit is enough

Let b(n) be the indicator of any set of integers, e.g. the actual survivors of the activated board in [Erdős #25](https://www.erdosproblems.com/25), optionally intersected with a fixed congruence chart. Put
```
A(s)=s Σ_(n≥1) b(n)n^(−1−s),       H(X)=1/log X Σ_(n≤X) b(n)/n.
```
A(s) has limit h at zero if and only if H(X) has limit h. In particular, for a fixed board it suffices to prove existence of this Abel limit for the *actual activated indicator*. This does not give the limit for an unrestricted board. Nor does it identify it with the Haar survivor mass without a bound on escaped hits.

Here is a compact moment proof of the reverse implication. Set T=log X. Put mass b(n)e^(−log n/T)/(nT) at u=e^(−log n/T)∈[0,1]. Its j-th moment is A((j+1)/T)/(j+1), tending to h/(j+1). By polynomial approximation on [0,1], the measures converge weakly to h times Lebesgue measure. The observable u^(−1) 1_(u≥e^(−1)) is bounded and has just one discontinuity, which has zero limiting mass. Its integral is H(X), hence tends to h. In the other direction, write the damped sum as a Laplace–Stieltjes integral of the accumulated harmonic mass and integrate by parts. If B(t)=Σ_(n≤exp t)b(n)/n~ht, then A(s)=s²∫_0^∞ e^(−st)B(t)dt→h. The same equivalence works for bounded signed b: dominate total variations by the same measures with b=1, which converge to Lebesgue measure. It is the bound and normalization, rather than just the absence of a negative sign, that make the sharp cutoff recoverable.

There is also a sharp single-damping diagnostic for [0,1]-valued b. If along a subsequence A(c/log X)→a and H(X)→h, with fixed c>0, then
```
e^(−c)(e^(ch)−1) ≤ a ≤ 1−e^(−ch)+e^(−c).
```
Indeed the rescaled harmonic empirical measure on log n/log X is dominated in the limit by Lebesgue measure (ordinary harmonic counts on fixed log-scale intervals). Given mass h in [0,1], the c·e^(−cu) weight there is smallest by packing the mass at the right endpoint, largest by packing at the left endpoint. Outside [0,1] the contribution lies between 0 and e^(−c). Both extremal profiles are feasible for a general bounded indicator along a sparse subsequence: assign the prescribed intervals on widely separated log scales, with earlier changes occupying a vanishing length on the new scale, and protect each profile to a rescaled radius tending to infinity before the next assignment. This supplies no such construction for activated residue boards.

## A direct signed-sum target for the quintic wheel

Let W_p count missed values of x⁴(x+1) over F_p for p>5, and let U_X be the product of 30W_p/(11p) up through X. The [sharp regularization](https://github.com/eliottcassidy2000/math/blob/8ff1fa6c63acfd36fefb13819a82ff6424ad847a/research/gilbreath_quintic_wheel_elliptic_euler_factorization_20261214.md#sharper-consequence-a-positive-limiting-constant-around-the-central-factor) reduces a positive finite limit of U_X/(log X)^(5/121) to the rank-zero central partial elliptic product. By [Conrad's Theorem 1.3](https://kconrad.math.uconn.edu/articles/eulerprod.pdf), this is equivalent to the arithmetic-normalized elliptic Chebyshev bound ψ_E(X)=o(X log X). In this test the branch correction and all higher prime powers can be removed entirely. The result is the exact wheel-only target
```
Σ_(5<p≤X) (30W_p−11p) log p = o(X log X).
```
Indeed 30W_p−11p=a_p+O(1), so Chebyshev bounds the branch error by O(X). If α_p,β_p have modulus √p, then the prime-power part k≥2 is at most 2Σ_(k≥2) Σ_(p≤X^(1/k)) p^(k/2)log p. Using Chebyshev it is O(X) from squares plus O(X^(5/6)log X) from the finitely many higher powers. Neither error affects the target. This illustrates precisely why proving the damped Euler product limit does not close the sharp moment test. Even a signed model with increments sin(log n)−sin(log(n−1)) has Abel-summed value zero while its unnormalized partial sums oscillate; that is a different normalization from H(X).

## Three historical inputs

- [Farey-cell block moments](https://github.com/eliottcassidy2000/math/blob/18eb5c6a07b75029ec95f89120380ff7c9cd3a50/agents/broadcast/MSG-1905-from-klein-2026-07-07-klein-2026-07-07-s178-thm-660.md) split exact finite second-moment evidence from an unchecked tail; the moment argument here spells out which infinite observer must converge, not just how many finite moments one has.
- [Collatz digit Markov laws](https://github.com/eliottcassidy2000/math/blob/246ccb871fdd758b81bd2002dba09ec60799b470/01-canon/theorems/THM-4473-collatz-digit-chains-rotation-repunits.md) retain an exact sampling measure; the Abel/log argument also has to specify the sampling measure before transferring a local observer to a sharp cutoff.
- [A Chan–Pak star inverse bank](https://github.com/eliottcassidy2000/math/blob/d4ed3e31d9bb3bbc420c7e0b50213cc65dcaf5c1/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/STAR_INVERSE_4096.md) closes an entire defect layer but is not a scalar cutoff. The sharp central wheel and the Abel wheel are likewise genuinely different bounds, even though both are assembled from the same local factors.

## Delay-only preservation of all chart peaks

[Freeze-and-release reduction](https://github.com/eliottcassidy2000/math/blob/e0023e34380a5f3d378261c828105f36e82615b7/research/erdos25_delay_only_exact_lower_upper_reduction_20261214.md): modifying only auxiliary activation times, without removing any congruence, produces Haar as a lower cutoff and preserves every original joint logarithmic limit across charts. For one board it keeps the exact original upper density. Existence of the actual-indicator Abel limit remains equivalent to density; this reduction supplies neither positive excess nor its impossibility. The pinned original problem activates at the modulus, so only the separate subfamily extraction directly returns a legal original instance.

## Floors on overlapping charts

A vector of future-minimum loss reserves prevents a post-release dip on every chart at once. Stopping at the first crossing protects all finite prescribed floors, attains at least one nontrivial boundary coordinate, and retains every old joint limit. It does not independently prescribe all chart minima. [Vector proof](https://github.com/eliottcassidy2000/math/blob/52a4aceebecdabc3abd0051f12587d6b00d31433/research/erdos25_simultaneous_chart_floors_by_future_surplus_20261214.md).

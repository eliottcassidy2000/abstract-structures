# Four binary blocks mix uniformly on the repunit wheel under global balance

Let q=2^L−1 (L≥2). Choose a binary 4L-bit word uniformly with exactly 2L ones, with no separate constraint on either half. Let ν be its residue law modulo q. Then, uniformly in r,
```
|q ν(r) − 1| ≤ q ν(0) − 1
             = 1/(16L) + (47/24 + 1/512)/L² + O(L⁻³).
```
Thus four blocks with just one global histogram have pointwise relative mixing. The constant is sharp at 0. In contrast, the [two-block pointwise examples](https://github.com/eliottcassidy2000/math/blob/f268e3efcc866ecbf454353a1e9fa070a11e6da0/research/riemann-repunit-two-block-central-mass-run-versus-alternation.md) display a growing ratio. This is a theorem about uniformly sampled integers, not about prime pairs.

## Why the worst residue is zero

Split into two 2L-bit halves. Conditional on the first weight k, the halves are independent and their weights are k and 2L−k. Complement the second half; its weight becomes k and its residue is negated because 2^(2L)−1≡0 mod q. Thus conditional on k their original sum has the law of a difference of two independent samples from the same measure μ_k. If f_k=q μ_k denotes its density, then the conditional relative error at r is the inner product (uniform inner product on the wheel) of f_k−1 with its translate by r. Cauchy–Schwarz bounds the magnitude by its squared norm, attained at r=0. Average with the exact hypergeometric weights binom(2L,k)^2/binom(4L,2L). Equivalently, every nontrivial Fourier coefficient of ν is nonnegative.

## Count at zero: one saddle rather than two

Use the [three-state collision transfer](https://github.com/eliottcassidy2000/math/blob/0cde8bf488718364b08276dc36e6dd3e9febe729/research/littlewood-mersenne-central-collision-second-coefficient.md) on its anti-diagonal, with weight difference marked. After complementing the second half we need congruent residues and equal weights (not both weights individually prescribed). At each phase let d be the difference of the two pairs of bits, with multiplicities 1,4,6,4,1 for d=−2,…,2. The carry edge i→j has d=2j−i; attach the Laurent monomial z^d. A congruent residue pair gives one cyclic carry path: the cyclic weighted difference fixes the initial carry, and rotation yields the others, all in [−2,2]. Reaching ±2 forces all differences to be that same extreme, which precludes equal weights. Thus we may take i,j in {−1,0,1}. The number N_L of original words with residue zero is the constant coefficient of tr M(z)^L, where M_ij is the local multiplicity times z^(2j−i) (zero if the difference is out of range).

At z=e^t write c=cosh t. Direct expansion gives the characteristic polynomial
```
λ³ − (6+8c)λ² + (16+40c)λ − 64.
```
The eigenvalues at t=0 are 8,4,2. For x=c−1, the branch at 8 is 8+8x+(8/3)x²−8x³+O(x⁴). Hence log(λ/8)=t²/2−(47/360)t⁶+O(t⁸): the quartic term is zero. On the unit circle the absolute matrix equals M(1), which is irreducible. Equality of spectral radii forces its edge phases to be a diagonal phase conjugacy up to a common phase; this follows by applying triangle equality to a maximal-modulus eigenvector, using the positive Perron vector. The three loops have phases z⁻¹,1,z, so equality forces z=1. Off each fixed neighborhood of 1 there is a strict uniform gap, and near 1 the two smaller eigenvalues have a strict gap as well. The dominant branch contributes λ^L to the trace with unit amplitude.

Substituting t=i y/√L in the coefficient integral gives the standard normal Gaussian. The sixth term contributes +(47/360) E[Y⁶]/L²=(47/24)/L²; there is no 1/L term and no square of a quartic term. Taylor expansion on |y|≤L^(1/30) and Gaussian tails on the remaining local arc give an O(L⁻³) relative remainder. Consequently
```
N_L = 8^L/√(2πL) · (1 + 47/(24L²) + O(L⁻³)).
```
Now q ν(0)=q N_L/binom(4L,2L). Stirling gives binom(4L,2L)=16^L/√(2πL) · exp(−1/(16L)+O(L⁻³)); division proves the claimed expansion. Independent integer dynamic programs for the full histogram and the Laurent carry trace agreed for L=2,…,9; the respective N_L values were 36, 216, 1360, 8736, 58560, 401792, 2839808, 20454912. Every residue in those tests obeyed the asserted sharp absolute bound.

## What this removes, and does not remove

Every nonempty residue event on any divisor of q has its uniform probability up to relative O(1/L), simultaneously, even a single CRT class. Any fixed binary suffix or fixed prefix only acts by an invertible affine change on the wheel, so two-offset divisibility or exact-valuation reports supported on q inherit the same relative estimate. For example, powers 9 and 7 both divide q whenever 6 divides L. The fixed-field [joint 9-and-7 hole](https://github.com/eliottcassidy2000/math/blob/f47aed8b6a0568d88ae3b4201a30483c66a0966c/research/hardy-littlewood-antiperiodic-carry-free-exact-zero-residue.md#A-finite-example-with-actual-twin-primes-and-two-distinct-prime-power-radices) can therefore disappear when the free balanced field is enlarged, even though it was exact in the six-bit fiber. Keeping all old pins within the variable field is a different model. In particular this argument cannot replace the prime-weighted middle-range estimate in the Hardy–Littlewood problem.

## Three archive bridges

- [Tournament Cartan commutator](https://github.com/eliottcassidy2000/math/blob/3174cfb2ef0c811198eff835ef85134dc6a0ceb1/05-knowledge/results/cartan_commutator_bch_s95.out): the commutator with the all-ones matrix records the score deviation while forgetting individual arc directions. Here reflection of the half-register similarly replaces Fourier phases by squared magnitudes. The retained information suffices for the extremal norm, not for reconstructing the hidden half-laws.
- [Lonely-runner denominator sieve](https://github.com/eliottcassidy2000/math/blob/bdd892bd680f3ee3af3cdd6128d6e536154ca223/04-computation/lean/TournamentH7/TournamentH7/LRC14CertRoute.lean): a missed denominator is an exact witness outside the covering branch. Here a missing CRT class would be an exact witness of nonuniformity; the uniform estimate excludes such witnesses on every subwheel simultaneously but says nothing about denominators off the wheel.
- [Guarded aliquot template](https://github.com/eliottcassidy2000/math/blob/132679c7ea8c92d8a5bf679d7affccb8d61ee303/05-knowledge/results/aliquot_guarded_cycles_20261014e.md): an affine closure gives a unique candidate, yet primality and the core guards remain to be checked. Here a carry closure fixes the carry state and global weight equality closes its guard, but primality of either word is not a carry-closure condition.

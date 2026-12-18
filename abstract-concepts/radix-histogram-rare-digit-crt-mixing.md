# Exact histogram mixing can be driven by a rare digit

Fix base b, a suffix of any length, and a k-digit variable block with an exact prescribed histogram. Choose a uniform permutation of that histogram, allowing leading zero. Let D be the set of digits actually present; assume |D|≥2. Put
```
r = min_(a in D) count(a),       d = gcd{a−a' : a,a' in D}.
```
For m coprime to b, put g=gcd(m,(b−1)d). The resulting integer is confined to one fixed coset modulo g. On that coset its probability at each residue modulo m is
```
g/m + O_b(exp(−c_b r/(1+log m))).
```
The implied constant is uniform in the histogram, k, and the frozen suffix. In particular relative errors tend to zero exponentially in √r for m≤exp(c'_b√r) with c'_b sufficiently small. For a singleton support the integer is deterministic.

This extends [the 0/1 positive-density swap law](https://github.com/eliottcassidy2000/math/blob/fbf4449433855ead2fcb53d17de1c1c1c9e1bd66/research/hardy-littlewood-fixed-digit-histograms-marked-crt.md), using the [exact histogram and wheel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/e1a3d1767ca2eb799149e38a2a4fb19175d5c3f4/abstract-concepts/narcissistic-digit-circles-and-trimmed-twin-window.md). The base-15 positive total in the older atlas is corrected in the linked 0/1 law: it is 202, not 203. The modulus g includes extra torsion from digit support, e.g. base 10 with digits {0,6} has a fixed residue mod 27 as well as the usual mod-9 constraint.

## Find disjoint swaps for a single Fourier mode

Take a character h modulo m. It is constant on the fiber iff m divides h(b−1)d: every difference of two permutations is a sum of adjacent swaps, and every difference of digits in the support can be swapped adjacently in some permutation. The fixed suffix only contributes a constant and a unit power of b to the variable block. Orthogonality of the constant characters gives the uniform law on the g-coset.

In any other mode take a most frequent digit a, present at ≥k/b sites. There is some other digit c with m not dividing h(b−1)(a−c). Write R=count(c), so r≤R≤k/2. Use the same multiplication-by-b escape argument as the 0/1 law: among O_b(1+log m) consecutive adjacent differences, one has phase distance at least 1/[2(b+1)] from an integer. From disjoint blocks of positions keep J≫_b k/(1+log m) such pairs, while leaving at least half the positions unpaired. If that quotient is bounded, the final claim follows by enlarging its constant. Averaging over the independent commute of the pair swaps multiplies the absolute character bound by at most ρ_b<1 for every pair carrying exactly the symbols a and c.

## Rare-digit matching and the coefficient estimate

Reveal just the uniformly chosen R positions of symbol c, including no information about other symbols. Let K be the number of selected pairs with exactly one such position. The K partner sites are distinct in the remaining k−R positions, where the copies of a are uniformly placed, with relative abundance at least 1/b. If X of the partners carry a, the hypergeometric average of ρ_b^X is at most λ_b^K for a constant λ_b<1. Indeed, it is the normalized K-th elementary symmetric sum of a population of 1's and ρ_b's, at most the K-th power of their mean by the arithmetic-mean bound for elementary symmetric sums.

The exact average over the c-positions becomes
```
E[λ_b^K] = [z^R](1+2λ_b z+z²)^J(1+z)^(k−2J) / binom(k,R).
```
Set t=R/(k−R). The ratio of polynomial values at t to (1+t)^k is
```
(1−2(1−λ_b)(R/k)(1−R/k))^J ≤ exp(−c_b JR/k).
```
There is no polynomial prefactor. To see this, normalize both generating polynomials at t so their coefficients, multiplied by t^j, give probability distributions. The denominator's atom at R is a binomial probability ≫1/√(R+1) by Stirling. The numerator is an independent sum with a binomial part of size k−2J≥k/2 and success probability R/k, plus J variables taking values in {0,1,2}. Its maximum atom is O(1/√(R+1)): convolution cannot increase the maximum, and the binomial part already has that bound. The two normalizations therefore cost only an absolute constant. This proves the exponential contraction in R and hence in r. Fourier inversion gives the stated absolute and relative bounds.

The loss depends on the abundance of the symbol actually distinguishing the Fourier mode, not just on the length of a very sparse digit block. No prime-weighted version, assertion about the full middle-radix range, or Hardy–Littlewood triangle-deficit estimate is claimed. Moduli sharing factors with b require freezing enough suffix digits to account for those factors separately.

## Combining rare digits with sparse Fourier carry words

The relative range improves to **log(m/g) ≤ c_b r/log(r+2)**, with relative error O_b(exp(−c_b r/(1+log(m/g)))), by combining the rare-symbol estimate with the [sparse carry-word argument](https://github.com/eliottcassidy2000/math/blob/473d07102eaf52975099ed841c25b0b61bd23653/research/hardy-littlewood-histogram-crt-nearly-exponential-moduli.md). This is a strengthening in the rare regime, not a competing claim about the typical histogram proof.

Here one must account for the fact that different characters may require different swaps. Fix the most frequent symbol a. For each nontrivial effective character choose a witnessing symbol c. If its phase orbit has G active adjacent positions, select a disjoint bank of at least a fixed fraction of G while leaving half the sites unpaired. The coefficient bound above then gives O_b(exp(−c_b rG/k)), not just a bound obtained from one active site per logarithmic block.

Write n=m/g. The effective character h modulo n maps for this pair to an initial phase with denominator
```
n_c = m/gcd(m,(b−1)(a−c)).
```
This map has multiplicity n/n_c, at most |a−c|/d ≤ b−1. This follows by writing the normalized phase as h times ((b−1)(a−c)/g)/n, with the frozen unit multiplier. Hence it is legitimate to sum separately over the at most b−1 choices of c and all nonzero modes on their grids. No unbounded multiplicity is paid for the choice of witnessing pair.

Use L=ceil(log_b(n+1)) transitions per block. A phase orbit with s active entries has at most 2s nonzero bounded carries, and its L-step carry word determines the initial phase to an interval of length b^(−L)<1/n. Thus there are at most (C_b(L+1)^2)^s such grid points; the all-inactive carry word only gives zero. For B=floor((k−1)/(L+1)) disjoint blocks, multiplication by successive powers of b permutes each grid. Hölder on the product of the B block penalties bounds the sum by the one-block sum with penalty exp(−c_b (r/k)B s), which is exp(−Ω_b(rs/L)). The resulting geometric series is O_b(exp(−c_b r/L)) once L≤c'_b r/log(r+2). Applying Fourier inversion on the fixed coset proves the relative estimate.

The stronger estimate still does not reach power-sized moduli in the original integer scale. The [upper-sieve mass bound](https://github.com/eliottcassidy2000/math/blob/c9873eae392b0a9529e54487fe33eda1bf4661a1/research/hardy-littlewood-two-mark-small-crt-mass-bound.md) explains why even perfect prime estimates confined to this subpower range cannot carry the existing two-mark triangle test.

## Sharpness at vanishing density

The scale in r is sharp even with r/k→0. Adapt [the balanced resonance](https://github.com/eliottcassidy2000/math/blob/13f619c772f75e22d21c4127271648546246b512/research/hardy-littlewood-histogram-crt-nearly-exponential-range-sharp.md): set m=b^ℓ−1, k=ℓ² (ℓ equal blocks of length ℓ), and prescribe r=floor(cℓ log ℓ) ones, the rest zeros, for small fixed c>0. Then log m has order r/log r, but chi-square distance from the uniform law on the forced coset diverges.

The ℓ frequencies b^j, 0≤j<ℓ, give distinct nontrivial effective modes and have equal magnitudes by cyclic rotation. Keep the last M=ceil(4 log_b ℓ) positions per block; the other positions affect the expectation by O_b(ℓ b^(−M)). The s=ℓM kept labels are draws without replacement with one-density ρ=r/k. Couple them to independent Bernoulli(ρ) draws by using the same uniform variable for the two conditional choices at every step. If S_i is the number of ones in the first i draws without replacement, the chance of a discrepancy at a step is the expected absolute difference between the two conditional probabilities. A union bound gives
```
Σ_(i<s) E|S_i−iρ|/(k−i) ≤ Σ_(i<s) sqrt(iρ)/(k−i) = O_b(log²ℓ/ℓ).
```
Here Var(S_i)≤iρ. A crude index-collision coupling is not small in this sparse regime; using the chance of changing the actual binary symbol is essential.

For independent draws, the sum of squared phase distances in a single block is O_b(1), and −log|1−ρ+ρ e(x)|≤Cρ||x||² for ρ≤1/4. The product magnitude is therefore ≥exp(−C_b ρℓ)=ℓ^(−C_b c+o(1)). For c small, both discarded-phase and coupling errors are smaller than half that lower bound. By Parseval, the ℓ modes contribute ≫ℓ^(1−2C_b c+o(1)) to chi-square. This rules out uniform relative mixing beyond the scale proved above even for vanishing density. It does not show failure in ordinary total variation or a comparable barrier for a prime-weighted estimate.

## The rare family is distinguishable in total variation

In the same sparse construction, total variation from uniform on the forced coset in fact tends to 1. The [balanced-case second-moment test](https://github.com/eliottcassidy2000/math/blob/2cca453059eacc31587425de1172bfb54543d123/research/riemann-hardy-littlewood-histogram-crt-larger-moduli-by-carry-codes.md#total-variation-tends-to-one-already-at-the-sharp-klog-k-scale) combines with the rare-symbol coupling above.

Let T be the sum of the ℓ rotated characters and write μ for their common expectation under the exact sparse histogram. On the uniform coset the characters are orthogonal, so E T=0 and E|T|²=ℓ. Under the histogram E T=ℓμ and |μ|≫ℓ^(−C_b c). Approximate each character using its last M positions per block. For any one rotation only O(M) other rotations have overlapping kept positions. Bound their covariances by an absolute constant. For all other pairs, the kept sets are disjoint and independent under iid Bernoulli draws. The joint coupling bound above remains O(log²ℓ/ℓ) because at most 2ℓM positions are drawn. It bounds the covariance under the true fixed histogram after adding the individual and joint coupling errors. The uniform-in-input truncation error is O_b(ℓ^(−3)) per character, so it does not alter the bound Var(T)=O_b(ℓ log²ℓ).

For c small, the event Re(T·conj(μ)/|μ|)≥ℓ|μ|/2 now has probability tending to one in the sparse histogram and to zero under uniformity, by Chebyshev. Thus the obstruction persists in the strongest probabilistic sense even when the majority-to-minority ratio tends to infinity. It still concerns integer fibers at special repunit moduli, not weighted prime pairs.

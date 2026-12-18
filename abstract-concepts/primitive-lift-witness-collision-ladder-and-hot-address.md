# The higher collision ladder for conditioned primitive-lift witnesses

Consider N cells that survived the small primes in the independent-prime model. Each large prime hits at most one cell. Allow separable weights: its probability of hitting i is w_p b_i, and its miss probability is 1−w_p Σb_i, assumed nonnegative. Condition on cover and on exactly N+r hitting primes. Then the selected prime set and the marked cell allocation are still independent. The allocation is a weighted surjection, and its occupancy vector c_i≥1, Σ c_i=N+r, has probability proportional to ∏ b_i^(c_i)/c_i!. All statements below concern this conditional model only.

## The collision ladder, including weighted cells

Suppose 0<b_i≤B, N^−1 Σb_i→μ>0, and N^−1 Σb_i^(j−1)→ν for fixed j≥3. If r∼τ N^((j−2)/(j−1)) for τ>0, then the number of cells with j hits converges to Poisson(Λ_j), where

    Λ_j = (2τ/μ)^(j−1) ν / j!.

With probability tending to one no cell has more than j hits, and the maximum occupancy is j with limiting probability 1−exp(−Λ_j), otherwise j−1. In particular for equal weights the triple threshold √N has coefficient 2τ²/3 as in the [birthday transition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ffed387e5f5ef40005440bb075becd9338dc95fa/sources/primitive-lift-extra-witness-birthday-transition.md), but fourfold hits first occur at r∼τ N^(2/3) with mean τ³/3, and fivefold hits at r∼τ N^(3/4) with mean 2τ⁴/15.

### Proof

For each named prime set an allocation contributes the same prime-only prefactor times ∏ b_i^(c_i). This proves the separation and the occupancy formula by multinomial counting. For every λ>0 the occupancy law is the law of independent positive Poisson variables C_i of parameters λb_i, conditioned on Σ(C_i−1)=r. Choose λ to make that sum have mean r; the mean is increasing, and the expansion x/(1−exp(−x))−1=x/2+O(x²) gives λ∼2r/(Nμ). Its variance is r(1+o(1)), and the sum of third absolute centered moments is O(r).

Here is the local estimate needed for the conditioning. The probabilities of zero and one extra at cell i satisfy P₀P₁≫λb_i uniformly. Using those two terms in the squared characteristic-function modulus yields |φ_i(θ)|≤exp[−cλb_i(1−cos θ)], |θ|≤π. Fourier inversion, after scaling θ by 1/√r, is dominated by a Gaussian. The central characteristic expansion, with third-moment total O(r), gives a local mass (1+o(1))/√(2πr) at the mean plus any bounded displacement. These statements remain true uniformly after deleting any fixed number of cells: their total removed mean and variance are O(1), and the bounds on the remaining mass are unchanged. The same integral bounds the point mass at *any* integer by O(r^−1/2), even far from the mean.

Thus forcing finitely many specified occupancies of fixed size changes their independent probability by a ratio 1+o(1), uniformly in the distinct chosen cells. The one-cell j-hit probability is (1+o(1))(λb_i)^(j−1)/j!. The sums of distinct products tend to Λ_j^s for each fixed factorial order s: repeated indices cost o(1) since the largest individual probability is O(1/N). Factorial moments give the Poisson law. For occupancy ≥j+1 sum the unconditioned probabilities O((λb_i)^j) and use the uniform O(1) upper bound on the conditioning ratio, giving O(Nλ^j)=o(1). The count of (j−1)-hit cells has expectation ≍Nλ^(j−2)→∞ (use the positive mean of b_i and convexity) and two-cell factorial moment asymptotic to the squared mean by the same conditioning calculation. It is nonzero with probability tending to one.

## One hot cell is a different limit, not a bigger Poisson coefficient

Keep one cell with b_*=β√N, β>0, and all others b_i=1. At r∼τ√N (τ>0), the hot cell's occupancy converges to positive Poisson of parameter 2βτ. Independently, the ordinary cells' triple count converges to Poisson(2τ²/3); they have no fourfold hits with high probability. Indeed the mean-matching λ is still asymptotic to 2τ/√N: the hot cell adds only O(1) extras to the total of order √N. Condition on each fixed hot occupancy and apply the same local estimate to the ordinary cells; all ratios tend to one, and the uniform point-mass bound gives tightness of the hot occupancy. Factorial moments conditional on each hot value give independence in the limit.

So at the birthday scale a single heavy address contributes a **Bernoulli** indicator of being triply hit, rather than another diffuse Poisson term. It also alone has positive limiting probability of ≥4 hits. This is a testable obstruction to replacing named weights by a global moment without a maximum-weight condition; it implies neither arithmetic anisotropy of actual primitive lift charts nor an estimate for shtuka sections.

## Three archive links

- [March Paley trace formula](https://github.com/eliottcassidy2000/math/blob/dc12f62eeec2bf9ec9f42876a568c737565776b4/01-canon/theorems/THM-133-h-trace-formula-p7.md): fourth powers distinguish distributions with the same quadratic budget. Here the (j−1)-st address moment controls the diffuse j-fold collision rate, while a single heavy atom can escape that law.
- [July runner slot census](https://github.com/eliottcassidy2000/math/blob/c39b56591b70b793ed6f9a594d68bbbd3a706fe8/05-knowledge/results/lrc14_slot_occupancy_hunt_opus_S286.py.out): occupying all named slots is stricter than choosing enough witnesses, which motivates conditioning on coverage before applying any birthday calculation. The linked search is finite, not a Lonely Runner proof.
- [October graceful-tree factorial fibers](https://github.com/eliottcassidy2000/math/blob/c4f10435c2a269b569ad0811b799795369a1b9dc/05-knowledge/results/graceful_factorial_fibers_20261019/GRACEFUL_FACTORIAL_FIBERS.md): freezing a carrier can leave factorially many named assignments. Here prime selection and named recipient assignments separate exactly under product weights, rather than being inferred from a scalar count.

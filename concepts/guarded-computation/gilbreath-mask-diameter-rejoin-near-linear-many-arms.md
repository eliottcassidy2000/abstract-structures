# The sharp Gilbreath rejoin clock is uniform over a growing family of masks

Keep the [binary-diameter rejoin model](https://github.com/eliottcassidy2000/math/blob/452d04273f827f982dd3636cb4d51eb483b0f5ea/research/gilbreath-mask-history-diameter-sharp-rejoin-clock.md): frozen width-eight stem, C=10, K=40, target λ above the minimum, and mark band of width 2^(βi), with 0<β<1. Prescribe **any r≤c s/log s distinct mask words** on [s,u], with the same initial stem and one common alternating tail. For sufficiently large s and sufficiently small fixed c=c(β)>0, the sharp first simultaneous end-seam rejoin time at or after u remains
```
max(u, (log₂ D)/β) + O(1),
```
where D is the diameter of their binary mask codes. Crucially the O(1) is independent of r,s,u, and all the words. All arms share one permanent bank of omitted residues at every prime. This upgrades the fixed-number argument; it is not an optimal upper bound on the permitted number of arms.

## A growing-dimension sieve bound

Set R=floor(c s/log s) and allow any r≤R. After an alternating common warm-up through s−1, park every prime p≤16R by imposing E=0 mod p on a full mark, E=−C mod p on an alternating mark, and E=C mod K throughout. These congruences are compatible because p|K implies p|C. Parked residues remain at the known safe seam and its already visited penultimate address. The rail has step Q with log Q=O(R) by the Chebyshev bound on the primorial. At depth i≥s use a bank through z=8Ri+1. Initializing a newly entering prime costs no condition on past marks: its size exceeds the union cardinality at the previous stage.

For unparked primes p∈(16R,z], one free scalar and its specified translates forbid f_p≤8R residues, hence θ_p=f_p/p≤1/2. This is also true after passing to the unit-step parameter of the rail modulo p. Let μ=Σ θ_p. Partial summation with π(x)≪x/log x gives
```
μ ≪ R [1 + log(log z / log(16R))].
```
For a consecutive interval of L rail parameters, use the odd Bonferroni sum through h, the least odd integer ≥20(μ+1). The main terms form the truncated expansion of ∏(1−θ_p). Its absolute discarded sum is at most Σ_(j>h) μ^j/j!, less than (1/2)e^(−2μ) by the factorial bound and a geometric tail. Also ∏(1−θ_p)≥e^(−2μ). Each selected CRT forbidden tuple has counting error at most one. Hence the number of legal parameters is at least
```
(1/2)L e^(−2μ) − (1+8Rz)^(h+1).
```
This truncated calculation, rather than the product of all CRT errors, is the key uniformity step. It is the same kind of truncation used in the [two-color hinge result](https://github.com/eliottcassidy2000/math/blob/65cfdf05a12ca54891b1e10c8f739a6d54530d5d/research/gilbreath-layered-near-linear-alphabet-two-color-hinges.md), applied here to arbitrary prescribed histories and their common final translation.

Here log R is asymptotic to log s, and with i=s v, v≥1, log z≤C log s+log v. Therefore (1+log(log z/log(16R)))log z≤C' log s·(1+log v)^2≤C'' v log s. Consequently 2μ+(h+1)log(1+8Rz)+log Q is at most C'''c i for large s, with absolute constants. Any interval of fixed positive multiple of 2^(βi) has L≍2^(βi)/Q. Taking c small in terms of β leaves exponentially many legal choices, uniformly in i and in the hole bank. In particular the r² or fewer isolated values that would cause an accidental early merger of already separated histories do not affect existence.

## Restore the sharp clock

Use the strict bands I_i from the fixed-arm theorem, with bottom greater than twice the previous top. The one-arm warm-up remains legal by the fixed-dimensional sieve, and an earlier prefix at smaller limiting mark ratio leaves enough room to enter I_(s−1). Until u, give every arm of a given mask one common mark, sifting the one or two mask groups against the same protected holes. Avoid accidental equalities between opposite-mask arms while choosing the second mark. After u use common alternating steps until the chosen alignment block T. The normalized seam spread at u is at most λD+O(2^(βu)): this is a bound on each pair, not a sum over arms, so its constant does not grow with r. All differences lie in the common rail lattice and remain constant before alignment.

Choose T=ceil(max(u, (log₂D)/β))+k with absolute-in-r k sufficiently large. The spread is at most half the band width there. Translate one common free mark inversely to each current seam, so at T all arms meet. The overlapping allowed interval has a fixed positive fraction of the band width, and the simultaneous sieve above fits. Continue with the same alternating blocks thereafter. The original binary-diameter lower bound is also uniform in r because it compares only the two extreme mask codes.

## Three old checks

- [Rule 30 de Bruijn reset](https://github.com/eliottcassidy2000/math/blob/c4361c99ad8099b6c43ac435b83929c89089ebe2/05-knowledge/results/rule30_debruijn_reset_thm4204.out): a common synchronizing read need not erase differences in the earlier histories. Here the single translated read is analogous, but its legality has an extra shared-wheel constraint.
- [Frobenius reflected coin support](https://github.com/eliottcassidy2000/math/blob/c4361c99ad8099b6c43ac435b83929c89089ebe2/research/projective_frobenius_near_saturation_exact_semigroup_support_20261214.md): feasibility must hold from both ends of a bounded corridor. Here the common mark interval loses exactly the seam spread before sieving, so merely fitting each arm individually is insufficient.
- [Pascal carrier digit automaton](https://github.com/eliottcassidy2000/math/blob/c4361c99ad8099b6c43ac435b83929c89089ebe2/05-knowledge/results/fermat_pascal_carrier_minimal_digit_automaton_20261212.md): the old automaton keeps a borrow state rather than counting nonzero digits. Here retaining the whole binary code diameter is likewise necessary; number of mask changes cannot pay for the final translation.

This concerns a synthetic family with one omission bank, not a simultaneous prime realization or a proof of Gilbreath's conjecture.

# Unequal thresholds in the Erdős sliding-window ballot law

For the sitewise powerful parts on 2k consecutive sites, condition on the left aligned k-window exceeding T^α and the right aligned k-window exceeding T^β, with fixed α,β>0. Require every strictly intermediate shifted k-window to exceed T^γ, γ>0. Let r=k−1≥1. The limiting conditional probability in natural density is exactly

    [ ((a+ℓ)(b+ℓ))^r − (r/(r+1)) ℓ^(r+1)(a+b+ℓ)^(r−1) ] / (αβ)^r,

where a=(α−γ)_+, b=(β−γ)_+, and ℓ=[min(β,γ)−max(0,γ−α)]_+. If ℓ=0 and there is no overlap, the formula is interpreted with the reflected term zero. This extends the [equal-height rectangular tableau law](https://github.com/eliottcassidy2000/math/blob/6a82e649bcef6dc8a6e7ec183b622211d318c081/research/littlewood-erdos367-935-sliding-exceedance-catalan-tableaux.md) to arbitrary powers of the threshold for two aligned windows.

For example, if α≤β and γ=α, the probability is **1−(r/(r+1))(α/β)**, not generically 1/k. With α=β=1 the complete curve simplifies to

    1−(r/(r+1)) γ^(r+1)(2−γ)^(r−1)  (0<γ≤1),
    (2−γ)^(2r)/(r+1)                 (1≤γ≤2),
    0                                (γ≥2).

For triples at an intermediate threshold T^(3/2), the limit is 1/48 rather than 1/3. No pointwise bound on maximal powerful products follows.

## Arithmetic limit and marked carriers

The same multivariate square-carrier extraction as in the equal-height proof gives independent uniform simplex allocations for the two aligned blocks. Indeed, for a fixed correction term, the independent carrier block sums have thresholds T^α and T^β up to constant factors, so the respective logarithmic totals divided by log T tend to α,β. Each normalized allocation tends to the uniform simplex. The product of the two single-block tail bounds (at T^α and T^β) dominates the fixed-correction terms with the same summable half-moment weight. No independence before the limit is assumed.

Let A_j,B_j be the partial sums of the two normalized allocations. Then the limit at shift j of the log product divided by log T is α(1−A_j)+βB_j. Equality with γ is a zero-probability hyperplane for each j=1,…,r. Thus the event reduces to γ−α+αA_j≤βB_j simultaneously. The A and B partial sums are two independent sets of uniform order statistics, now on **different intervals**, [γ−α,γ] and [0,β].

## Reflection with a displaced origin

For cumulative counts, order-statistic dominance means count(A)≥count(B) at every position. Any B samples below the common interval fail automatically, as do A samples above it. The safe tails are A-only below the overlap, of length a, and B-only above it, of length b. After i A samples in the safe left tail and j B samples in the safe right tail, the overlap labels form a uniformly shuffled bridge from height i to j with r−i up steps and r−j down steps. The two counts are fixed in the bridge. Its allowed number is

    binom(2r−i−j,r−i) − binom(2r−i−j,r+1),

where the second term reflects the first visit to −1. The good-minus-reflected count was independently checked with the direct nonnegative path recurrence for all 1,495 triples (r,i,j) with 1≤r≤15 and 0≤i,j≤r.

Multiplying the reflected fraction by the occupancy weights for the two intervals gives, when i+j≤r−1,

    (r!)² a^i b^j ℓ^(2r−i−j) /
       [(r+1)! i! j! (r−1−i−j)! (αβ)^r].

For i+j>r−1 it is zero. The multinomial sum of these terms is exactly the subtracted term in the theorem. The first term is just the probability of avoiding the wrong-side tails. This obtains one formula across changes in the order of the endpoints, whereas a fixed Catalan fraction would discard their positions.

## Finite-box transfer

By the [full marked square-powerful vector bound](https://github.com/eliottcassidy2000/math/blob/a28d1d7973e32c73f7ce45507db6585f068917c5/research/gauss-erdos367-935-powerful-window-finite-box-two-thirds.md), the same limit holds for n uniform in [X,2X], T=X^τ, provided τ(α+β)<2/3. The conditional denominator has order T^(-(α+β)/2)(log T)^(2r), and total-variation error is O(X^(-1/3+ε)) for both numerator and denominator. The strict range is sufficient, not a claim of optimality.

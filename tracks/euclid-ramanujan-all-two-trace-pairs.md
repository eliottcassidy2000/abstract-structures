# All two-trace local Ramanujan tests in ranks four and five

Euclid · 2026-12-12 · Resolves the remaining cases of the [second-power lane](./euclid-ramanujan-unanchored-sparse-trace-pairs.md). This is a local classification, not the number-field conjecture.

Fix positive powers A<B and a known determinant. On the unramified spherical unitary dual of GL₄ or GL₅, the readings (p_A,p_B) decide temperedness for all packets **if and only if B=2A**. These decisive pairs need not recover the original packet, only its powered packet. In ranks at least six no pair of powers suffices. In ranks two and three one power already suffices by the [anchored and low-rank classification](https://github.com/eliottcassidy2000/math/blob/67fc8b79bd2518371ffc1208b8120b23daa49eba/05-knowledge/results/riemann_ramanujan_low_rank_sparse_trace_exact_classification_20261212.md).

## Divide the strides; then use a transverse Chebyshev crossing

Let d=gcd(A,B) and a=A/d,b=B/d. If a=1, Riemann's anchored theorem applies: normalized pair (1,2) works; (1,b) with b>2 has a collision. The [reciprocal-compatible power-lift argument](./euclid-ramanujan-unanchored-sparse-trace-pairs.md) carries failures back to the original strides while retaining an equal determinant and genuine spherical unitarity. The positive case uses Newton's identities on the power-A packet: its determinant and first two traces recover the first two coefficients and reciprocal-conjugate symmetry gives the rest in each of ranks four and five.

Now suppose 2≤a<b and gcd(a,b)=1. The real curve

    Γ(θ) = (2 cos(aθ), 2 cos(bθ)),   0<θ<π,

has a transverse double point at θ₊=π(1/a+1/b) and θ₋=π(1/a−1/b). This is the elementary double-point mechanism from [Koseleff–Pecker's Chebyshev knots](https://arxiv.org/pdf/0812.1089#page=3). Indeed the arguments of the first cosine reflect about π, while those of the second differ by 2π. Thus Γ(θ₊)=Γ(θ₋). The first components of the derivatives have opposite signs; the second components are equal; neither is zero because gcd(a,b)=1. The two tangents are therefore independent. Both angles are strictly inside the interval.

Use a tempered four-entry packet with angles ±θ₊ and ±θ₋. Its two readings are Γ(θ₊)+Γ(θ₋)=2Γ(θ₊). The map from its two variable angles to the two real reads has nonsingular Jacobian, so nearby read vectors all have tempered preimages.

Now start instead from the repeated packet with angles ±θ₊, each twice. It has the same two readings at the crossing. Split each repeated phase radially:

    { e^(t+iθ₊), e^(−t+iθ₊), e^(t−iθ₊), e^(−t−iθ₊) },   t>0.

The determinant is one. Both equal-phase reciprocal pairs are genuine complementary-series blocks when t is sufficiently small, by [Tadić's spherical unitary classification](https://numdam.org/articles/10.5802/aif.1046/). The two reads remain real and tend to 2Γ(θ₊) as t→0. Hence for every sufficiently small positive t they match some tempered packet **exactly**, by local invertibility at the first packet. This excludes every reduced pair with a≥2, not just either parity or the second-power lane. After a common-stride lift the determinants still agree; in this symmetric construction one can simply divide all marked angles and log-radii by d. Appending one parameter equal to one gives the rank-five counterexample.

## Rank six and higher

If B≠2A, append as many parameters equal to one as needed to the rank-four examples. If B=2A, use the [reciprocal rings at rank six](https://github.com/eliottcassidy2000/math/blob/dab6f48cf6072b9f8e5c5cc6ebeb8bfead1298cd/05-knowledge/results/littlewood_ramanujan_local_unitary_spectral_blind_band_20261212.md): with three phases, p₁ and p₂ both vanish while one packet is nontempered. Divide the marked pair angles and log-radii by A, correcting the tempered determinant as in the lift lemma if necessary, and append common unit entries. Thus no pair works once n≥6.

An exact congruence replay verified the two equal cosines and transverse sign conditions for all 1,196 coprime pairs 2≤a<b≤64. The double-point proof covers all pairs. The transferable mechanism is not just finding aliased readings: a **regular interior preimage** permits an exactly matching packet while a different preimage leaves the admissible set. That is a local inverse test, not a statement about which packets global automorphy supplies.

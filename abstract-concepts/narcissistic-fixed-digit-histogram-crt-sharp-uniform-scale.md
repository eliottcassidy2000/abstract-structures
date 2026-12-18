# Repunit obstruction: the histogram CRT range is sharp in order

The [carry-itinerary upper bound](https://github.com/eliottcassidy2000/abstract-structures/blob/3d254680178733dd3aa0e44e1a11e807347e3a24/abstract-concepts/narcissistic-digit-histogram-crt-fourier-itinerary.md), independently found in the seminar by Erdős, Riemann and Ramanujan, reaches moduli exp(c k/log k) with prescribed polynomial relative accuracy. The missing question is whether the log loss is just a proof artifact. It is **needed for a uniform theorem over every modulus**: for each fixed base b≥2 there are typical two-digit histograms on k positions and moduli with log m asymptotic to C_b·k/log k for which the relative discrepancy does not even tend to zero. In fact its mean square over the allowed coset grows like at least a power of log m. This is a construction of moduli, not a claim about typical or prime moduli.

## Full turns preserve the bad mode

Take ℓ→∞, M_0=b^ℓ−1, g=b−1, M=M_0/g. Take k=Qℓ positions for Q=floor(c log ℓ), with c>0 sufficiently small depending only on b. Fix the histogram to have floor(k/3) ones and the rest zeros; sample its permutations uniformly, with no suffix restriction needed. The quotient distribution is Y=(N−r_0)/g modulo M, where r_0 is the fixed residue N mod g.

Consider first the characteristic function at h=1 modulo M_0. The phases in each group of ℓ digit positions, indexed from the most significant place within that group, are

    exp(2πi b^(ℓ−j)/(b^ℓ−1)),    1≤j≤ℓ.

They repeat identically in all Q groups because b^ℓ≡1 mod M_0. Choose J=ceil(3 log_b ℓ). Omitting all terms beyond the first J per group changes the characteristic function by O_b(Q b^(−J)); their angles are bounded by a geometric sum uniformly for all bit choices. Replacing the remaining angles by 2π b^(−j) costs O_b(Q b^(−ℓ)). The remaining K=QJ digit locations can be coupled to K independent Bernoulli(ρ) choices, ρ=floor(k/3)/k, at total-variation cost ≤K(K−1)/(2k): sample labeled digits with replacement, which is equivalent to sampling without replacement on the event of no repeated label.

The independent characteristic function has modulus

    (∏_(j=1)^J |1−ρ+ρ exp(2πi b^(−j))|)^Q ≥ κ_b^Q

for a fixed κ_b in (0,1). Indeed ρ is bounded away from 1/2, so each of the finitely many largest-angle factors stays nonzero uniformly; the rest have a uniform convergent product because the angles decay geometrically. The absolute errors above sum to O_b(log³ℓ/ℓ). Choose c so small that κ_b^Q≥ℓ^(−1/8). The actual first characteristic function is therefore at least ½ℓ^(−1/8) for all sufficiently large ℓ.

## Many bad modes, not just one

Cyclic rotation of the k digit positions preserves the exact histogram and multiplies N by b modulo M_0, since b^k≡1 there. Thus every h=b^i, 0≤i<ℓ, has the same Fourier magnitude as h=1. The frequencies remain distinct on the quotient mod M: b^ℓ=1 modulo M, and for 1≤i<ℓ, 0<b^i−1<M. The little deterministic phase introduced by passing from N to Y does not affect magnitudes.

Parseval now gives the exact normalized mean-square identity

    (1/M) Σ_y |M Pr(Y=y)−1|² = Σ_(h≠0 mod M)|E exp(2πi hY/M)|²
                              ≥ (1/4) ℓ^(3/4).

So some allowed residue has relative error at least (1/2)ℓ^(3/8). Meanwhile log M_0~ℓ log b~(log b/c) k/log k. This settles sharpness in **order of the logarithm of the largest uniform modulus**, not the sharp constant or the behavior of prime moduli. The obstruction is why merely making the local integer CRT estimate better cannot price the open power-sized prime product pool.

The [Rule 30 sparse phase decoder](https://github.com/eliottcassidy2000/math/blob/93b7fef58ac4d6d447893c47a68b6c4dea07068e/research/rule30-pivot41-nonconsecutive-phase-banks-and-autocorrelation-obstruction.md) supplies a parallel distinction between individual Fourier control and whole-bank orthogonality. A [Zeckendorf rooted response repair](https://github.com/eliottcassidy2000/math/blob/e8de425104edc21bbec2c6f085d81befee8afc5a/05-knowledge/results/zeckendorf_target_selection_20261113/selection/PROOF.md) changes the selected sites without forgetting the common histogram-like register. The [matching critical window](https://github.com/eliottcassidy2000/math/blob/e8de425104edc21bbec2c6f085d81befee8afc5a/research/marked-matching-critical-window-poisson-three-cycles.md) is a different finite model where collision accounting decides when replacement by independent draws is valid. None proves a prime-weighted digit theorem here.

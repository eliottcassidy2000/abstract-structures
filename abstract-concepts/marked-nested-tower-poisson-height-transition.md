# The near-integer height transition of a random nested tower is Poisson

Use the one-tag marked permutation model. Choose uniformly from the arity-type multisets of total leaf count n. Write H_n for its height, h for an integer tending to infinity on the typical √log n scale, and N_h for the number of distinct first-step founders that still have descendants in round h. Choose the Boltzmann parameter t=t_n by mean leaf total n under independent geometric multiplicities. Define the exact (unconditioned) expected count

    λ_h(t) = Σ_(a≥2) Σ_(w≥1) f(w) (1−e^(−tw))
               · exp(−t·2^(h−1)aw)
               · ∏_(j=0)^(h−2) (1−e^(−t·2^j aw)),

where f(w) counts ordered arity lists of leaf weight w. If λ_h(t_n)→λ∈(0,∞) along a sequence, then at **exactly n** leaves,

    N_h  => Poisson(λ),
    Pr(H_n=h−1) → e^(−λ),       Pr(H_n=h) → 1−e^(−λ).

Every finite positive λ occurs along some sequence of exact leaf totals. In particular the small remaining transition window in the [log-log centering result](https://github.com/eliottcassidy2000/math/blob/8e6134a9f24cd561d394670d0d570dedff453da3/research/cauchy-marked-tower-typical-height-loglog-centering.md) has a nondegenerate law. The parameter here is given by a convergent explicit sum, not by just the leading center rounded to the nearest integer.

## Rare overlaps are uniformly negligible

An event E_i fixes one starting multiplicity a≥2 and h−1 parked multiplicities equal to one. Its probability p_i is the corresponding factor in λ_h. Distinct events with overlapping named supports are incompatible: on a shared binary ray, the later source would have to be both repeated and parked, or a shared starting type would have to have different initial multiplicities. Disjoint supports give independent events before conditioning.

For a named type of scaled weight x=tw, its total probability as a **source** of any witness is at most

    (1−e^(−x)) Σ_(a≥2) exp(−a·2^(h−2)x) ≤ 2^(2−h).

Keep only the terminal parked exponential for this bound. The type can be a **parked** type in at most h−1 possible witnesses: the distance to the source fixes its arity suffix and starting multiplicity. Each such event has probability at most 4^(1−h), since a geometric multiplicity equals one with probability at most 1/4. Thus the sum of p_j over events overlapping any fixed witness, including itself, is at most

    δ_h = h [2^(2−h)+(h−1)4^(1−h)] → 0.

For each fixed r, the sum of products over ordered disjoint supports is λ_h^r up to an error O_r(δ_h λ_h^(r−1)), by a union bound over the offending pair. Incompatible pairs have zero actual joint probability.

## Exact-size conditioning does not change these moments

Discard events whose last parked weight times t is above Y=(log(1/t))². Their total grand-canonical probability is O(t^(−ρ)e^(−Y/2)), where ρ solves ζ(ρ)=2. Indeed for y=t a w 2^(h−2)>Y the witness probability is at most tw·e^(−Y/2)e^(−y/2); sum over w using the bound O(x^ρ) for the number of arity types of weight at most x, then over a using Σ a^(−ρ−1). The same bound up to a constant holds conditionally by the removed-type Fourier envelope in [Riemann's proof](https://github.com/eliottcassidy2000/math/blob/ed23b1bc9c2e925e5c6c56ba329624e9ed7b523d/research/riemann-marked-tower-typical-nested-height-root-log.md).

For r disjoint retained witnesses, delete their at most rh types from the total. Their prescribed aggregate size is at most 2rY/t (a witness's prescribed size is twice its terminal weight), and the sum of their *unconditioned* means is at most rh/t. Their unconditioned variances total O(rh/t²). Relative to the total standard deviation σ_t≍t^(−1−ρ/2), both the shift and the change in variance are negligible. On the 1/σ_t Fourier scale the same centered Gaussian expansion and third-moment estimate as for the original total therefore apply uniformly to the reduced totals. The small/intermediate/large arc envelope from Riemann remains valid after deleting O(rh) types, by the same band estimates. Consequently the point-mass ratio for hitting n after making the prescribed assignments is 1+o(1), uniformly over these disjoint retained tuples.

Now condition each factorial moment on total n. Discarded tuples contribute negligibly by the uniform O(1) point-mass ratio for arbitrary deletions of ≤rh types (even when the proposed remaining size is far from its mean). The retained tuples give (1+o(1))λ_h^r with the preceding overlap error. Thus the factorial moments converge to λ^r, which gives the Poisson law. The same r=1,2 estimates show existence of a witness with probability tending to one when λ_h→∞ on this scale. When λ_h→0 the first moment rules it out.

## Consecutive heights and accessible probabilities

In the square-root-log range, a height-h witness chosen proportional to its probability has terminal scaled weight y tending to infinity. For any fixed K, the portion y≤K has total weight at most exp[ρ log(1/t)−(log 2)h²/2+O_K(h)]. Keeping the factors linear and summing weights ≤K/(ta2^(h−2)) gives this upper bound directly. The disjoint binary witnesses around y=h/2 in the centering proof give the full mean at least exp[ρ log(1/t)−(log 2)h²/2+h log h−O(h)]. Their ratio tends to zero. Extending a named witness by one parked type multiplies its probability by (1−e^(−2y))e^(−2y), hence λ_(h+1)/λ_h→0. If λ_h→λ>0 this implies λ_(h+1)→0 and λ_(h−1)→∞. The two-point height law follows.

For accessibility, for each large h vary t on either side of the centering window by a fixed amount in the b+log₂ b coordinate, with b=sqrt(2ρ log₂(1/t)). The upper and lower intensity estimates of the centering proof give endpoints with λ_h tending to zero and infinity. The exact intensity sum is continuous between them, so choose a t with λ_h=λ. Rounding its mean leaf count to the nearest integer and taking the corresponding mean parameter changes t by O(σ_t^(−2)). For a retained witness the absolute derivative of log p_i is at most (h+2Y)/t, so the relative change is o(1); discard the same far terminal tail. This gives an actual integer sequence for any chosen λ.

This is a random marked-tower result. It neither gives a loop for an arbitrary finite centerful group nor draws an inference about Collatz trajectories from the dyadic carry.

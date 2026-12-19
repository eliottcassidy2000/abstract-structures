# Rule 90 pooled word frequencies come from a single early block

The [exact per-row Rule 90 count law](https://github.com/eliottcassidy2000/abstract-structures/blob/1f6505e0aea578e1b7a5e6b3996efaa53176d394/abstract-concepts/rule90-periodic-spatial-language-and-pascal-count-law.md) has an exact time sum. In the spirit of [the Rule 150 pooled limit](https://github.com/eliottcassidy2000/math/blob/00776ac5fc994dfb21b7636158dac58e8c80bc34/research/rule150-all-word-pooled-space-time-frequency.md), pool all occurrences of all nonzero words of fixed width ℓ through a time cutoff T. For any nonzero finite seed of diameter D, choose B dyadic with 2B≥D+ℓ. The limiting vector of shares is **exactly the vector of pooled shares already in rows B through 2B−1**, so all limits are rational and all words that ever occur have positive share. There is an exact rank-one correction at block-aligned cutoffs and an explicit upper bound on the error at every cutoff.

## Pascal summation identity

For high time h let K(h)=2^popcount(h) be the number of enabled Rule 90 tiles. Let R(h)=K(h)/2^ν₂(h+1) be the number of contiguous runs in their enable tape. Use prefix sums S_K(H)=Σ_(h<H)K(h) and S_R similarly. The identity is

    2 S_R(H) = S_K(H) + K(H) − 1.

Indeed K(2h)=K(h), K(2h+1)=2K(h), R(2h)=K(h), R(2h+1)=R(h). Consequently the difference 2S_R−S_K is unchanged at 2H, and increases by K(H) in passing to 2H+1. K(H)−1 satisfies the same recursion from zero. As a cross-check, the identity was tested at the first 200,000 integers.

## Exact word-count vector

Let N_t(w) be the occurrence count of w on row t and set

    P_w = Σ_(0≤r<B) N_r(w),    Q_w = Σ_(0≤r<B) N_(B+r)(w).

The per-row formula is N_(Bh+r)(w)=A_r K(h)+C_r R(h), with A_r=N_(B+r)(w)−N_r(w) and C_r=2N_r(w)−N_(B+r)(w). Combining with the prefix identity gives, at time BH,

    Σ_(0≤t<BH) N_t(w)
      = (Q_w/2) S_K(H) + (P_w−Q_w/2)(K(H)−1).

The second term is a fixed vector of word corrections multiplied by a single endpoint factor. For an incomplete last block, add K(H) times the sum of its A_r values and R(H) times the sum of its C_r values, both over the retained low residues. This is an exact finite-time law, not a claim that each row resembles the pooled limit.

If 2^k≤H<2^(k+1), then S_K(H)≥3^k and K(H)≤2^(k+1). The endpoint and partial-block terms therefore perturb the normalized shares by at most O_{seed,ℓ}((2/3)^k), uniformly in the stopping point. Every word present in the low-only case also appears in the second block because all its enabled neighbor pairs occur there; conversely the two blocks cover the full language. Hence Q_w is positive exactly for the words that ever appear. The aligned error scale is sharp when the vectors P and Q are not proportional: at H=2^k−1 the endpoint factor is 2^k−1 and S_K=3^k−2^k. If P and Q are proportional, the aligned shares are already exact at every positive aligned cutoff.

Occurrence pooling forgets every coordinate of a sighting. It is a different observable from the [stationary Rule 90 packet](https://github.com/eliottcassidy2000/abstract-structures/blob/9d2775359005872d082688cce4c75363c4a9fe00/abstract-concepts/rule90-stationary-center-exact-dyadic-packets.md), and does not bound the nonlinear Rule 30 center.

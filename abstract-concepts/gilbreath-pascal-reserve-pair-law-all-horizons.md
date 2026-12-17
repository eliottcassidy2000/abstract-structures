# A two-cost recursion gives the full Pascal reserve law at every horizon

[Kaczynski's dyadic-codimension law](https://github.com/eliottcassidy2000/math/blob/8c4d6430a484dd69a17f6076cb296598acbee531/research/gilbreath-pascal-reserve-full-law-at-dyadic-codimension.md) computes entire reserve distributions when the checks split into parity blocks. The [half-size cap-one decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/21d1744c51cf03752dc72097ac38f5148d25dbb9/abstract-concepts/gilbreath-binary-aftershock-cap-one-pascal-decoder.md) works pointwise at every horizon. Lifting that recursion from two costs to their *joint distribution* gives the full law at all horizons, without enumerating target tapes, boundary histories, or syndromes. It also permits independent but nonidentical or biased target bits.

## Exact carrier and combination rules

Let C(N,k) be the span over F₂ of the first k columns (indices 0,…,k−1) of the Pascal matrix at dyadic width N. Each site i has a pair (A_i,B_i) of costs for writing 0 or 1. Hamming distance to target x is the special case (x_i,1−x_i), and repeated address classes aggregate their leaf pairs by addition.

For N=2H, Lucas gives the block matrix [P 0; P P]. Hence if k<H, a codeword is (a,a) with a in C(H,k). Combine each physical pair of sites i,i+H by
`(A,B),(C,D) → (A+C,B+D).`
If k≥H, a codeword is (a,a+b), with arbitrary a and b in C(H,k−H). Minimize over a separately in each pair (the target bit of b chooses equal or unequal writes):
`(A,B),(C,D) → (min(A+C,B+D),min(A+D,B+C)).`
Nothing is lost by this minimization; one smaller code constraint remains. At k=0 write zeros and sum first costs. At k=N choose the cheaper bit per site and sum those costs.

## Distribution rather than individual decoding

Start with the independent pair laws of the leaves. At every level the two input pairs use disjoint leaves, so multiply their atom probabilities (or their exact integer masses) and accumulate into their output pair. Distinct output sites again use disjoint leaves. The two entries *inside one pair* generally are not independent and must be retained jointly. At termination convolve the independent first-cost marginals (or pointwise-minimum marginals for k=N). For identically distributed leaves, one joint pair law at each level suffices. For a class of h fair target sites the initial masses are binom(h,w) at (w,h−w); with nonidentical Bernoulli sites use each literal marginal or the resulting Poisson-binomial class law.

At total fair width N the final integer masses sum to 2^N. The procedure uses polynomial arithmetic: a pair involving at most L original unit-cost sites is supported on at most (L+1)² pairs. A naive combination is already polynomial even with nonidentical site laws; this is a full-distribution algorithm, not a claim of the faster time bound for a single marked target.

## Exact checks

* N=8,k=3 gives 8, 64, 104, 64, 16, as in the parity-block formula.
* N=16,k=5 gives, in increasing distance order, 32, 512, 3,456, 12,800, 21,088, 17,408, 7,936, 2,048, 256. After identifying repeated lanes the active width is 8 and its codimension is 3, not dyadic.
* Compared to literal exhaustive codeword and target enumeration for all k at N=2,4,8 and for 0≤k≤7 at N=16; every coefficient matched.

Simple replay: initialize a map with keys (0,1),(1,0) and unit mass. For each stated combine rule loop over the two maps' atoms, compute the new pair, and add the product of masses. In the identical-leaf case both maps are the current common map. Then fold N to H, subtracting H from k in the min rule, until a terminal case. Power the terminal one-site generating polynomial to the number of remaining sites. For the independent brute control, construct the k generators by the bit-submask test (i&j)=j and use Hamming distance to all their XORs.

The resulting distribution is exact for the chosen input laws. Nothing here says prime-derived target tails are independent or that the moving seam remains safe; those are separate arithmetic obligations.

## Fixed decoder-target weight before any XOR fold

For a uniform comparison among decoder targets at observed total weight w, attach an integer w_i to each input pair and add w_i at every combine, alongside the two costs. Keep joint masses in (cost₀,cost₁,w) until the final convolution and extract coefficient w. Although the uniformly chosen fixed-weight bits themselves are dependent, this works because the underlying count first takes the product of unrestricted disjoint subtree counts, and conditions only after combining them. It gives the same deterministic score but a different reference law, preserving the observed density as in the earlier Gilbreath named-lag controls.

At N=16,k=5 and weight 8, among the 12,870 such targets the positive counts are 22, 1,280, 7,728, 3,584, 256 at distances 0,2,4,6,8 respectively; there are no odd distances. Checked by literal enumeration. This is a combinatorial baseline, not a theorem about the actual ordering of the prime tail.

**Which density is fixed.** Here the weight is measured on the Hamming target fed to the decoder, before its high-bit XOR folds. In the Gilbreath inverse reserve that target is D^k b, not the untransformed physical tail b. The transform preserves the uniform unrestricted law, but generally not weight classes. For fixed physical-tail density use [Weil's original-tail conditioning](https://github.com/eliottcassidy2000/math/blob/be72d4bad3ada6ec22b00df7e98f935655b63266/research/weil-gilbreath-reserve-fixed-untransformed-tail-weight.md); at width 16, horizon 5, and weight 8 it has 6,336 odd scores even though the fixed-target law above has none.

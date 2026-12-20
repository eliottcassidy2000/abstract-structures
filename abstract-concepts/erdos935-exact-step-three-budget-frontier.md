# Exact price of scarce step-three progression tests

For the [weighted Erdős #935 progression bank](https://github.com/eliottcassidy2000/math/blob/e4b031063a3f96525fe443a28c053546a70a377f/research/erdos-935-two-step-exact-width-seven-eight-deficits.md), give the step-three rows a total weight budget B. Steps one and two remain unrestricted except for site capacities. Write λ=2−√(5/2); the values remain normalized by χ and conditional on the same height input. At widths k=7,8 the exact optimum is

    min(k/(2+λ), V_k+s_k B),

where V_k is the optimum with no step-three rows. At width 7 the slope is s₇=1−λe=2b, using the [original dual](https://github.com/eliottcassidy2000/math/blob/e4b031063a3f96525fe443a28c053546a70a377f/research/erdos-935-two-step-exact-width-seven-eight-deficits.md). The breakpoint is t₇=(1−λ+λ²)/(2/λ+λ²+λ−1)≈0.173165. At width 8 the slope is s₈=1−λ+λ²; the breakpoint is 2t₈=2λ²/(λ²+λ³+2−λ)≈0.191735.

For the upper bound keep Erdős's two-step dual scores. The step-three row at width 7 reads λe; both step-three rows at width 8 read λ(1−λ), leaving precisely the deficits s₇,s₈. Uniform site scores give the saturation bound.

At width 7 use step-one rows starting at (0,4) with weight a=1−t₇ each, and at (1,3) with weight b*=t₇/λ each. Use step two at start 1 with weight e*=1−λa−b*, and step three at start 0 with weight t₇. The four site loads up to reflection are a+t₇, λa+b*+e*, a+λb*, 2b*+λe*+λt₇, all one.

At width 8 use step-one starts (0,5) with weight a=1−λ+λ²t₈ each, and (1,4) with weight b*=1−λa−t₈ each. Use step-two starts (0,3) with weight d=1−a−t₈ each, and step-three starts (0,1) with weight t₈ each. The four site loads up to reflection are a+d+t₈, λa+b*+t₈, a+λb*+λd, b*+d+λt₈, all one. All weights are nonnegative by 0.418<λ<0.419.

The saturation certificates use only rows tight in the priced dual. Interpolating with a two-step optimum attains the entire line segment for smaller B. This prices a necessary added move in the [atlas shared-capacity sense](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md), not an assertion about actual extremizing consecutive integer blocks or a proof of Erdős #935.

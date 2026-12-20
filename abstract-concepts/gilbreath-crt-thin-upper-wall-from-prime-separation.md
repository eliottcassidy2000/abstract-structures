# Prime separation makes the CRT continuation wedge thinner on the upper side

The [individual-cap wall](https://github.com/eliottcassidy2000/math/blob/060601062ade6b368f494bcb91783f551dee618f/research/euler-gilbreath-crt-cap-aware-common-tail.md) sharpens the lower bound on H for a given R, where R=G(2)/G(1), H=G(4)/G(1), and G(j)=∏(1−jx). The usual upper bound H≤R³ admits a diffuse continuation. Actual optimizing CRT tails above Q are far from diffuse: [cube-scale spacing](https://github.com/eliottcassidy2000/math/blob/3cbceb9af7289b5b5e926522932ab15f25aa194f/research/shannon-gilbreath-crt-cube-scale-effective-roster.md) gives total mass after the first weight x at most 2C x^(4/3), where C=8192. This gives a uniform *upper* bound without searching for the first selected prime:
 
    0 ≤ H−3R+2 ≤ 32 C t^(7/3),

where t is the exact affine cap of that optimizer prefix, hence x≤t. A rational upper enclosure of t^(1/3), checked by cubing, suffices in applications. Intersect this fence with H≤R³. For a linear score comparison with negative H coefficient, either upper wall separately gives a two-endpoint test. To use their pointwise minimum, also test their intersection inside the interval: on each subinterval the score lower bound is concave. The difference between the cubic and the affine wall is decreasing for 0≤R≤1, so there is at most one interior intersection.

## Recursion and the named first weight

Set z_i=x_i/(1−x_i); then R=∏(1−z_i) and H=∏(1−3z_i). Write D=H−3R+2. Appending z changes D to (1−3z)D+6z(1−R). With a=z_1 and r=sum_{i>1} z_i this yields
 
    6ar(1−3r) ≤ D ≤ 6ar+3r².

Indeed 1−R for any partial product is at least a and at most the sum of its entries, and the damping products are at least 1−3r. The upper estimate also follows by summing six times the pair products. Pass to infinite tails by convergence. In the cube regime r≤a and a≤(16/15)x, r≤(16/15)2C x^(4/3), so 6ar+3r²≤32 C x^(7/3). The generic upper wall has excess (1−R)²(R+2) of quadratic order, versus 7/3 here. If the first weight is known there is a tighter rational bound still:

    H ≤ (1−3a) [R/(1−a)]³.

Just factor the first term and apply the diffuse upper bound to the rest. This envelope is sharp if the rest is permitted diffuse mass at fixed R, not necessarily for prime banks. Exact cross-products verified the three displayed bounds on 1,819 ordered four-slot examples with normalized weights on a 1/200 grid. The upper fence applies when transplanting a hypothetical optimizer's tail, not to arbitrary near-winners without an additional spacing argument.

## Source and archive comparisons

- [Crossed equal-mass prime triples](https://github.com/eliottcassidy2000/math/blob/5df3e9fcdfd8cbdcbfb39036c1b8da2deaca2242/research/hardy-gilbreath-crt-equal-mass-crossed-triple-fixture.md): Hardy's six primes at scale 7681, common mass and moment ratio 1121426 were independently rechecked. That fixture tests finite prefix differences; it does not say the optimum has two distinct prefixes.
- [Toothpick tournament contact code](https://github.com/eliottcassidy2000/math/blob/5d7cdd0bf9aa059c263fa3110a78106ae55d8c1e/research/tournament-two-arc-selector-toothpick-contact-code.md): the full class retains a named parent/child bit pair, while self-converse retains their XOR. Likewise retaining the first prime weight separately gives a stricter wall than the aggregate ratio alone.
- [Antipodal time checks](https://github.com/eliottcassidy2000/math/blob/5d7cdd0bf9aa059c263fa3110a78106ae55d8c1e/04-computation/borsuk_antipodal_opus_S401.py): the experiment keeps exact critical times before quotienting by reflection. Here also an upper bound for a projected score need not identify a real prime witness.
- [Polygonal Kepler clock](https://github.com/eliottcassidy2000/math/blob/5d7cdd0bf9aa059c263fa3110a78106ae55d8c1e/05-knowledge/results/kepler_lrc_20261020_polygon_reformulation_polygonal_order.md): use the corrected one-sided area-rate criterion, not the refuted fractional-colouring equality. Its marked zero-rate faces illustrate why directional information can survive a coarse total but cannot be recovered from it.

These are comparisons for length-23 CRT marks; general roster ties and consecutive-prime adjacency remain open.

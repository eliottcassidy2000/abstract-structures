# Carry-law weights at the microscopic dyadic near-balance scale

[Weil's address dictionary](https://github.com/eliottcassidy2000/math/blob/19473fc1866d4464aa425c9a1c7a4c46b085c337/research/weil-erdos-balanced-seam-marked-microscopic-defect-spectrum.md) names every seam in a fixed normalized cost band. Under prefix-cell mass the atoms are not equally weighted: the two closest misses have limiting weight ratio 9:2, not 1:1. This is distinct from [Shannon's stationary phase law](https://github.com/eliottcassidy2000/math/blob/3e50171269748b05b41c742fde80f91185e58735/research/shannon-erdos-carry-near-balance-two-exact-log-phases.md), which concerns cutoffs above the microscopic band.

For a named prefix P of p repeat/switch letters with row (u,v,w) after its final switch, put j=L−p−1 and append A^j B. Under the [three-state carry normalization](https://github.com/eliottcassidy2000/math/blob/55bcd2cf55fc1fa25b2596aa296ce33248ab2a01/research/erdos-omission-four-label-all-order-symmetry-compression.md), its exact common-prefix-cell mass is

    [(13/3)v6^j + 12u4^j]/[32·8^L].

Indeed A^j sends the row to (4^j u,6^j v,6^(j−1)v), so applying B and the terminal column (3,2,1) gives that numerator. The denominator retains the first fractional bit and uses the original integer-part law. Thus dividing by (3/4)^L gives a limiting atomic weight (13/576)·v/6^p plus an exponentially small correction, uniformly on any fixed cost band, which contains only finitely many prefixes. This gives the marked measure in coordinates (normalized defect, limiting location) even when costs tie.

Through cost 1 the exact relative weights v/6^p are:
    
    mark        location   weight
    01:B        0.5        16/6
    01:BBB      0.625      128/216
    00:BB       0.25       64/36
    01:ABB      0.875      96/216
    10:ABB      1.125      96/216
    00:BBBB     0.3125     512/1296
    00:ABB      0.125      256/216
    00:BABB     0.4375     384/1296
    01:AABB     0.9375     576/1296
    10:AABB     1.0625     576/1296
    10:BBB      1.375      64/216
    00:ABBBB    0.15625    2048/7776
    10:BBBBB    1.34375    512/7776

At the first three-way tie, the location 1/4 carries twice the *combined* weight at 7/8 and 9/8. To reproduce the table, take starting rows (4,0,0), (0,4,4), (0,4,0), and zero; enumerate p≤5 ending B, keep 0<3^p u≤2^p v. Recover locations by switching/repeating the named first bit and extending the final bit indefinitely.

Scope: fixed microscopic band of the rectangular omission-host reference law; not either unrestricted Erdős problem.

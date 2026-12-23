# The 66-site Moore-57 packing core is impossible

Assume a degree-57 diameter-two Moore graph G exists. Then for any edge set F, the graph G−F has 28 edge-disjoint spanning trees iff |F|≤1653 and D_F(T)≤29|T|−e_G(T) for every connected induced T of size at most **65**. Here D_F counts deleted edges touching T, counting a deleted internal edge only once. This sharpens the earlier [66-site test](moore57-global-packing-test-66-site-witness.md). There may be a smaller sufficient radius. Nothing here decides existence of G.

## Excluding the last possible core

At t=66 a failed test with at most 1653 deletions would require e_G(T)≥29·66−1652=262. In fact every 66-set has at most 261 induced edges.

Write A for the adjacency matrix, J for the all-ones matrix, x=1_T, and r=(A−7I)x−1. The Moore graph satisfies A²=56I−A+J, so

    (A+8I)r = (t−65)1,
    Σ r_v = 50t−3250,
    Σ r_v² = t²+5t+3250−30e_G(T).

For t=66 with e≥262 these give (A+8I)r=1, sum 50 and squared norm at most 76. Let B=Σ_{r<0}|r_v|, H=Σ_{r<0}r_v², and q=|{v:r_v>0}|. The total excess Σ r_v(r_v−1) is at most 26. Each negative contributes at least 2|r_v|, so B≤13 and H+B≤26. Positive entries satisfy r_v(r_v−1)≥2(r_v−1), whence q≥50+B−(26−2B)/2=37+2B.

For each v with r_v>0 the total negative mass at its neighbors is at least 7, since the neighboring signed sum equals 1−8r_v. Squaring and summing gives at least 49q. On the other hand, an individual negative vertex is counted at most 57 times on the diagonal, and two distinct negative vertices have at most one common neighbor (the graph has no 4-cycle). The same sum of squares is therefore at most

    57H + (B²−H) = 56H+B² ≤ 56(26−B)+B² ≤ 1456.

But 49q≥49·37=1813, a contradiction. Consequently the t=66 test always passes, proving the result by the prior partition reduction. In particular the 66-site budget never ties the all-singletons budget.

The obstruction uses both eigenvalues of the distance-regular identity and the actual named neighbor overlap, not just the largest positive eigenvalue. This supplements rather than replaces the [break-divisor classification of small physical deletion patterns](moore57-break-divisor-deletion-dictionary.md) and the [first pentagonal core](moore57-pentagon-first-cyclic-packing-obstruction.md).

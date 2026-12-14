# Prime equality rules out odd-block lifts by their first and last marked addresses

Combine the [all-length Pareto equality classification](https://github.com/eliottcassidy2000/math/blob/27fb699241c80187cfc156ebb2af01a8bbdba404/research/gilbreath_pareto_rib_budget_and_all_length_equality_20261214.md) with the [prime-side constant-prefix exclusion](https://github.com/eliottcassidy2000/math/blob/9b2ec121333120e10411b626fdb28ec978078acc/research/gilbreath_prime_strict_dyadic_uncertainty_toll_20261214.md). The odd-factor lifts are not interchangeable once their marks are assigned to actual prime positions.

Let n=Bd be the number of half-gaps, B a power of two and d odd. The half-gaps are m a_i, and the positive integers a_i lie in one common residue c modulo Q. Assume the endpoints a_0 and a_(n−1) agree modulo 2Q and choose c in that common class. The top x_i=(a_i−c)/Q has even endpoint bits. Suppose its total parity is odd and the *integer* positive-depth edge sums of its absolute-difference triangle attain an exact Pareto pair of its binary XOR problem. In other words the two sums on this integer tape equal two complementary powers of two whose product is B. The four-vertex XOR read gives lower bounds on these sums cell by cell, so equality means each positive-depth edge entry is literally its parity (0 or 1).

By the all-length classification the odd positions are

    B(b−1)+I, B(2b−1)+I, ..., B(d−b)+I,

where 0≤I<B and b is a power of two with 2b dividing d+1. Their leftmost position is j_L=B(b−1)+I; counting inward from the right the first odd has index j_R=B(b−1)+B−1−I. By triangularity of the Pascal XOR transform, the left edge is zero before depth j_L, and the right edge is zero before depth j_R. The equality assumption makes those exact integer zeros. The first disagreement with a constant prefix reaches the edge at precisely its index, since the preceding cone is constant at the top and zero thereafter. So the first j_L left gaps equal a_0 and the first j_R right gaps equal a_(n−1).

Pick odd primes ell_L,ell_R outside the factors of m a_0 and m a_(n−1), respectively, with every prime in the packet larger than both. A run of ell_L−1 identical left gaps would contain ell_L primes along a full progression mod ell_L, impossible; similarly on the right. Thus there is an exact necessary address filter

    B(b−1)+I ≤ ell_L−2,
    B(b−1)+B−1−I ≤ ell_R−2.

In particular 2B(b−1)+B−1 ≤ ell_L+ell_R−4. This rejects nonrepeated equality lifts first. It rejects all lifts when B≥ell_L+ell_R−2, regardless of the odd factor d. Stronger rejection is possible by checking the remaining I with the required popcount. There is no claim that surviving addresses occur on actual primes.

## A second, geometric equality condition

The first nonzero high block on each edge is also its only nonzero high block: it is at high index b−1, by the Pascal-column description of the Pareto tape. Within that block the last low coordinate B−1 is 1 on both edges. Thus each edge's last 1 occurs at depth Bb−1, and there are only zeros later. For integer equality the *entire row at depth Bb−1* is constant 1: otherwise its first departure from the leftmost value would produce a later nonzero on the left edge, which is impossible. In the original half-gap scale the row is constant mQ when Bb−1>0. In particular a repeated lift (b=1) of an arbitrarily long run must produce a constant row already at B−1; e.g. at B=2 every neighboring pair of half-gaps must differ by exactly mQ. When B=b=1, the same reasoning makes x identically 1, which the even endpoint condition already excludes.

These are tests of equality on two full staying ribs. They do not show that the prime-3 wall traverses either rib.

# Above the halfway threshold, the alphabet exponent drops

[Littlewood’s simplex packing](https://github.com/eliottcassidy2000/math/blob/2ebee0b244dbc263199cb24aedf1c7a46c75d3ff/research/littlewood-gilbreath-multiface-threshold-tetrahedron-packing.md) treats thresholds up to half of the coordinates rounded up. For a fixed set of d pins, positive weights w_i, and integer excess x≥0 with w·x≤T, consider the test “at most s coordinates are positive,” equivalently at least d−s minimal faces. Among finite abelian linear reports followed by an arbitrary predicate, the optimal alphabet has exact order
```
Θ(T^min(d,2s+1)),   0≤s<d,
```
and the upper bound can use one odd cyclic alphabet, hence one selectable Kummer prime. Thus with four pins, testing at least three minimal coordinates is *cubic*, even though testing at least two is quartic. This result gives the exponent, not the sharp coefficient outside the packing regime.

## Lower bound from a smaller simplex

Write b=min(d,2s+1). Consider differences v of two legal lattice points in the b-coordinate subsimplex at cap T−Σ_i w_i. Orient any nonzero v so its positive support exceeds zero and is at least as large as its negative support. Let P and M be those two supports, so |M|≤s. Put X=v_+, Y=v_- initially. If |P|≥s+1, no modification is needed. Otherwise add one to both X and Y at s+1−|P| fresh positions outside P, choosing the positions in M first. There are enough positions in all d because s+1≤d. The support of X becomes s+1; the support of Y is at most max(|M|,s+1−|P|)≤s. These changes cost at most Σ_i w_i and preserve the difference. Therefore every nonzero difference from that smaller simplex is forbidden in the report kernel: if the report collapsed it, it would confuse a passing x with a failing one. The b-dimensional lattice-point count gives Ω(T^b). The argument includes s=0.

## Upper bound from nonnegative moments

If d≤2s+1 use an injective mixed-radix box register. Otherwise pick distinct positive integers a_i and record
```
M_j(x) = Σ_i a_i^j x_i,   j=0,…,2s.
```
Suppose x has support S of size at most s and y≥0 has all the same records. The polynomial P(z)=∏_(i∈S)(z−a_i)^2 has degree at most 2s, vanishes exactly at marked addresses in S, and is strictly positive at all other addresses. Hence Σ_i P(a_i)y_i = Σ_i P(a_i)x_i =0 forces y to be supported on S. In fact the first |S| moments then recover x on S by Vandermonde. This is stronger than recovering just the threshold.

Every moment is a nonnegative integer O(T), with a constant depending only on the pins and weights. Choose an odd base B=O(T) larger than all those moments and send Σ_j B^j M_j modulo B^(2s+1); no carry or wrap is possible on legal inputs. In the d≤2s+1 case the analogous odd radix on coordinates gives B^d. Odd-order Kummer selection realizes the coefficients while killing unpinned coordinates, by [the odd cyclotomic relation theorem](https://github.com/eliottcassidy2000/math/blob/4bb8b86a47720eb2d607e9252ed669e488fc3cf5/research/hardy-gilbreath-signed-shell-odd-kummer-sign-readout.md).

The divide is between a whole simplex difference body and a threshold that allows the projection to identify dense configurations. As with the earlier packing theorem, this is a wheel-phase readout, not an estimate for actual prime runs.

# Alternation for irregular packed BSD intervals with equal displacement mass

The [homogeneous alternating cut](https://github.com/eliottcassidy2000/math/blob/b02f783d45a3abefafe3705e0b5616a98818e6c6/research/erdos-bsd-equally-spaced-packed-cut-alternation-and-first-defect.md) assumes equally spaced, identical packs. In the ordinary finite-line log-Vandermonde model, equal spacing and identical occupancy can both be dropped. Give block i occupancy m_i and positive slack d_i. **If all m_i d_i agree, then with zero spin fields the two alternating choices are the unique optima**, regardless of the widths, locations, and internal low-pack offsets, provided the blocks' displacement supports are strictly ordered and disjoint. The ordinary endpoint identification is separate.

For each low point x in block i, give its motion segment [x,x+d_i] ordinary length measure; count overlapping segments with multiplicity. Call the resulting measure μ_i. The mixed interaction between i<j is
```
J_ij = integral (v−u)^(-2) dμ_i(u)dμ_j(v)
     = integral_0^∞ t A_i(t) B_j(t) dt,
A_i(t)= integral exp(tu) dμ_i(u),
B_j(t)= integral exp(−tv) dμ_j(v).
```
Use index 0 on the left and n+1 on the right as zero boundary functions. For a<b define
```
c_ab = J_ab − J_(a−1,b) − J_(a,b+1) + J_(a−1,b+1)
     = integral_0^∞ t (A_a−A_(a−1))(B_b−B_(b+1)) dt > 0.
```
Equal mass and strict order of the supports give the two monotonicities at every positive t. Double telescoping gives J_ij = Σ_{a≤i<j≤b} c_ab. In spin coordinates the score Σ_{i<j} J_ij s_i s_j therefore differs from (1/2)Σ_{a<b} c_ab (Σ_{i=a}^b s_i)^2 by only a constant. Alternation minimizes every interval square by parity; any equal neighboring spins strictly increase the term for that pair. This also gives a direct certificate for other geometries: nonnegative c_ab and positive c_(a,a+1) suffice, whether or not the measures have equal mass.

Every equal-neighbor join costs at least 2c_(a,a+1) in these score units, even before counting longer intervals. As in the homogeneous field argument, if the maximum absolute alternating field sum on an interval is <min_a c_(a,a+1), the best alternating phase still wins: compare a D-join word with the phase differing on at most D of its alternating runs, giving a possible field gain of at most twice that interval bound per join.

**Unequal mass can change the answer**, even for singleton options at the ends of three intervals [0,6], [8,9], [11,17], with fixed anchors 7 and 10 and zero spin fields (unaries canceled). Adjacent cross-ratios are 4/3 while the outer ratio is 121/85, which is larger. Alternation leaves the outer pair uncut and is not optimal. Exact rational products checked 10,974 spin configurations up to global complement on 280 unequal-spacing equal-mass fixtures, with occupancies and slacks varying.

## Three older links

- [Square-sum radial cuts](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/square_sum_radial_cut_gram_and_alternating_strips_20261214.md) also represent a cut cost by positive squares using a Laplace kernel. Their squares test continuum imbalance; here the squares are discrete interval sums, with a parity floor that alternation reaches exactly.
- [Inert cube-class support-two packets](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/01-canon/theorems/THM-3818-scaled-inert-cubeclass-support-two-pair-packet.md) separate common scale from a labelled pair's shape. Here common displacement mass survives arbitrary changes of the constituent occupancy and slack, and is the scale that makes the ordered kernel monotone.
- [Many apexes on a binary rim](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/graphic-charge-many-apex-rim-binary-sharp.md) uses interval-sum observables to account for a global certificate; here the nonnegative interval weights make each local parity minimum compatible with every other one.

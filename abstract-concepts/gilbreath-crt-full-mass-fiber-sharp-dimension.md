# Sharp dimensions of the full fixed-mass ratio and moment fibers

The [full-fiber moment upper bound](https://github.com/eliottcassidy2000/abstract-structures/blob/c707b90e409754601888a53b260e153e5de63174/abstract-concepts/gilbreath-crt-full-mass-fiber-moment-dimension.md) is sharp for cube-spaced prime tails, for any smooth additive read φ(x)=cx+c_k x^k+O(x^(k+1)) with the corresponding derivative expansion and c_k≠0, k≥2. For every sufficiently small positive fixed mass the Hausdorff dimension is 6/(3k+1). In particular the ratio-log, cubic and quartic dimensions are 6/7, 3/5 and 6/13. This excludes any zero-score or optimizer restriction.

## Prime abundance and local spacing
Write α=4/3, β=k−1+α, η=2−α and γ=η/(α−1)=2. From a remaining mass s keep every prime weight x for which s^α≤s−x≤2s^α. The shifted denominators comprise an interval of length comparable to s^(−2/3) near s⁻¹. [Huxley's short-interval prime number theorem](https://doi.org/10.1007/BF01418933), in its range above exponent 7/12, gives ≍s^(−η)/log(1/s) children uniformly. For small s the next chosen weight is at most 2s^α and hence satisfies the existing spacing cap 8192 x^α. The completed tree has the original total mass.

Subtract the fixed linear read. The child center at x is φ(x)+φ(s−x), with derivative in x of magnitude ≳s^(k−1) throughout the candidate interval. Distinct prime weights are at distance ≳s². Each child's read range lies within O(s^(αβ)) of its center by the previous diameter bound applied at mass s−x. Since αβ>k+1 for k≥2, distinct children are separated by ≳s^(k+1), even after all future choices. This also bounds the number of a parent's children meeting an interval of length r by O(1+r/s^(k+1)).

## Mass distribution
Choose uniformly among the children at each node and push the measure to the readout. For s_n at depth n, t_n=log(1/s_n) obeys t_(n+1)=αt_n+O(1). The log of the reciprocal cylinder mass is at least ηΣ_(j<n)t_j−O(Σ_(j<n)log t_j). The sum of t_j is t_n/(α−1)+O(n+1) by telescoping; the logarithmic error is O(n²). Therefore each cylinder at mass s has measure ≤C_ε s^(γ−ε), uniformly.

Center an interval of radius r at a readout and take the node of remaining mass s on its path for which s_child^β≤r≤s^β. The interval meets no other node at that depth: separation at any earlier fork is at least a constant times the previous mass to power k+1, larger than s^β for sufficiently small starting mass since αβ>k+1. The children of this node have measure at most C_ε s^(αγ−ε) (adjust ε if needed). Hence the interval measure is bounded by
```
C_ε s^(αγ−ε) (1 + r/s^(k+1)).
```
The first term is O(r^d) for any d<γ/β using r≳s^(αβ) and sufficiently small ε. For the second, αγ−(k+1)=γ−β, and r≤s^β gives r s^(γ−β−ε)≤r^d s^(γ−βd−ε)≤r^d. Frostman's mass bound gives dimension at least d for every d<γ/β=6/(3k+1). The earlier cover supplies the matching upper bound.

Thus the dimension-zero binary choice family is a thin subfamily. Full branching in actual short prime intervals is what supplies the positive dimension.

# Apex Hamilton weighted inversion and binary product

For a transitive deletion, encode arcs to the apex as an ordered binary word. Each opposite pair N before F contributes a weight 2^(distance-1), with one extra for adjacent pairs; H=1+weighted sum. The source-sink arc is the k=1 terminal inversion extreme. The two opposite binary reads U,V recover H/2^m up to O(m2^-m), asymptotically independent in random words; product uniforms give the exact limiting distribution. [Proof](https://github.com/eliottcassidy2000/each-problem/commit/661f6846f8ed72aa41bf704ec979938b547babd3).

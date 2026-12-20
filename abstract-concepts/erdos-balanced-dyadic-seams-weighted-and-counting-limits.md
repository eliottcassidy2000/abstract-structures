# Two sampling laws for the exactly balanced dyadic seams

Scope: the four-label reference carry law for the rectangular omission host, not Erdős #600 or #1033 as stated.

Use [the exact balanced language](https://github.com/eliottcassidy2000/math/blob/e915bf231cf9c5942b243a721bf99d82848d2654/research/erdos-omission-four-label-exactly-balanced-dyadic-seams.md) and [its seam coordinates](https://github.com/eliottcassidy2000/math/blob/ee21199e8621f6363234d42542f142fc53e5c50c/research/euler-omission-balanced-seam-accumulation.md). At fixed minimal depth m, sample either (a) uniformly among nonempty balanced seams, or (b) with weight equal to the four-label law's mass of the common prefix cell, keeping its integer part. These have different limiting probability laws:
 
* Counting: half at 0 and half at 3/2.
* Prefix-mass weighting: 6/13 at 1, and for each i≥0 masses (2/13)(2/3)^i at 2^(−i−1) and (1/39)(2/3)^i at 3/2−2^(−i−2). There is no atom at 0 or 3/2.

**Proof.** In the oriented three-coordinate row the terminal test for a cylinder mass uses (3,2,1) (up to the common divisor 4·8^(m−1)), by the [marked carry matrices](https://github.com/eliottcassidy2000/math/blob/3940cbcd6e90b31c8f4b84aa1caeb7b468cfef19/research/erdos-omission-four-label-binary-carry-gluing.md) and [compression](https://github.com/eliottcassidy2000/math/blob/55bcd2cf55fc1fa25b2596aa296ce33248ab2a01/research/erdos-omission-four-label-all-order-symmetry-compression.md). The final accepted row always has form (V,2V/3,0). A repeat sends (u,v,w) to (4u,6v,v); a switch sends it to (v,4(u+w),4u). Therefore the four families have the following V values:
 
    lower ladder:     16·4^i·6^(m−4−i), i=0,…,m−5
    upper ladder:     16·4^i·6^(m−5−i), i=0,…,m−6
    two near 1:       4·6^(m−3) each.
 
Divide by 16·6^(m−4). The relative weights are r^i, r^i/6, and 3/2 each, with r=2/3. Their total tends to 3+1/2+3=13/2. The exact coordinates differ from their indicated limit by only 3·2^(−m), and the truncated geometric tails give an O((2/3)^m) Wasserstein-1 error after normalization. For counting, almost all indices in either ladder go to infinity, the two singleton fractions vanish, and the two ladder lengths differ by one; summing the distances 2^(−i−1) and 2^(−i−2) gives O(1/m) Wasserstein-1 error. Weak limits are not total-variation limits supported on the moving finite grids.

This is a distinction between what is visible under counting and what the original carry law actually samples; the accumulation set alone supplies neither distribution.

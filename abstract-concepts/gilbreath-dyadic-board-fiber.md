# Lifting a marked difference board by one bit

Fix the raw top row mod 2^k and the whole realizable board mod 2^(k−1). The cells of residue 2^(k−2) are exactly the independent sign sources for the new bit, with 2^A upper boards for A active cells. Relative to a compatible baseline, the bit obeys homogeneous Pascal XOR with one input at each of those cells. The left-edge image has size 2^R, where R is the rank of the impulse columns. A cell (s,j) has edge generating series z^(s+j)/(1+z)^(j+1), truncated to the board width.

**Geometric caution.** Counting right endpoints can undercount edge rank. In the width-four example, the sources (1,1) and (2,0) both first reach depth 2. Their later entries distinguish them, so there are four rather than two edge lifts. Knowing the lower edge alone is not what this result assumes. This extends [the sign-query/linear-sketch split](https://github.com/eliottcassidy2000/abstract-structures/commit/7314b812c82cdb2ee13a7cd4008782c0e68e0264), uses finite marked comparison lifts, and supplies no probability, cap or consecutive-prime certificate.

[Proof, literal lifts and replay](https://github.com/eliottcassidy2000/math/commit/c673400b18a1180fbd891c39971f2bfa04899c68).

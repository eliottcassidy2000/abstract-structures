# An independent equality row can glue torsion digits

Let A be an integer row lattice, M its saturation, and w a new integer row rationally independent of A. Write A'=A+Zw and M' for its saturation. Then M'/M≅Z, because M is primitive and the rank rises by one. Choose a generator u modulo M and write w=t u+v, v∈M and t>0 (reverse u if needed). There is an exact sequence
```
0 → M/A → M'/A' → Z/t → 0 .
```
The first map is injective by independence of w; the last map is reduction of the u coefficient mod t. The relation in the middle group is t[u]=−[v]. Changing the lift u changes [v] by an element of t(M/A). The extension splits exactly when [v] belongs to t(M/A), by checking whether a lift of a generator of Z/t can be adjusted by an old torsion class to have t-fold multiple zero. In particular two p-factors can glue into one p²-factor, not merely coexist. The same argument localizes at p. A dependent new row is different: it can kill old torsion, since the old rational saturation then does not grow.

**Actual example.** In the [28097–28229 prime packet](https://github.com/eliottcassidy2000/math/blob/e48d21a5bbe8b1d1d91a453e0a44a066ce26fcfc/research/gilbreath_actual_consecutive_prime_chambers_with_smith_four_and_nine.md), write D_1,…,D_8 for the distinct nonzero tie rows through fold eight in their replay order. The added old saturation generator b=(2D_6+D_7)/3 is nonzero mod the old row space over F_3. For the ninth-fold row w the exact relation is
```
w = 3u + D_5 + D_8 + 2b
u = (0, 1, 1, -3, 1, -1, 0, 1, 1, -2, 1, 0)
```
The old saturated rows together with u have rank 9 mod 3, so u generates the new rank-one quotient after localizing at 3. The gluing class is 2[b]≠0. The extension is Z/9, not (Z/3)^2. This distinguishes the attachment mechanism from merely counting [extra Smith digits](saturated-equality-lifts-and-smith-precision.md).

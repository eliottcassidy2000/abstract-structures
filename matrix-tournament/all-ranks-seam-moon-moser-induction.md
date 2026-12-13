# All-rank additive seam induction from one five-clique bound

**Result, conditional only on the cited finite base and rigid-half lemma.** For every power of two q≥32,768, the unrestricted binary additive seam minimum is M₀(q)=q(q/8−1)/2, and the first strictly larger cost is exactly M₀(q)+3q/8. All minimizing bad masks are the within-fiber masks of eight parallel affine (log₂q−3)-flats. Here a board assigns a covector z(x) to every x in F₂^r and a pair xy is bad iff (z(x)+z(y))·(x+y)=0.

**Inputs.** The [finite gap cascade](https://github.com/eliottcassidy2000/math/blob/16a8b2f0a435f19ebfb0b456dcbb91914f218460/research/erdos_additive_seam_signed_rectangle_gap_cascade_20261213.md) establishes the base q=32,768 including its sharp next gap. Use the [matched-half theorem](https://github.com/eliottcassidy2000/math/blob/94ea61d69056a21195ae0c7bdd45b4941b417a42/research/additive_seam_rigid_hyperplane_cross_cost.md) and the [one-row gap and construction](https://github.com/eliottcassidy2000/abstract-structures/blob/df2ded4675fee4163e75f2ec609493c27c64ddbf/matrix-tournament/rigid-half-exact-second-cost.md) for the branch with an optimal affine half. The new step below excludes the other branch through the attained one-row gap, uniformly in rank. No recurrence computation, signed-count truncation or 2-adic limit is used in the induction.

## 1. A global bound from one common-neighbor cap

In an n-vertex graph let c_j be the number of j-cliques and A_j=(j+1)c_(j+1)/c_j the mean number of common neighbors of one. For a k-clique S, the sum of common-neighbor counts of its (k−1)-faces is at most n+(k−1)d(S). A vertex contributes k if it is adjacent to all S, at most one otherwise. Sum over S: the left side is the sum of squared common-neighbor counts of the (k−1)-cliques. Cauchy gives k A_(k−1)≤n+(k−1)A_k whenever c_k>0. Thus A_k≥k A_1−(k−1)n whenever those cliques exist. If no 5-clique exists the same argument at the largest clique gives A_1≤4n/5; the edgeless case is immediate. Consequently, when every 5-clique has at most C common neighbors,
```
2 missing edges ≥ n(n−1) − n(4n+C)/5.
```

## 2. Apply it to the good-fiber graph

Fix a nonzero direction d with m bad internal pairs among its q/2 two-row fibers, and n=q/2−m good fibers. Its clean graph on good fibers joins two fibers if all four cross comparisons are good. Five mutually clean good fibers form ten mutually good rows. They have at most q/32 common neighboring fibers: the [address cap](https://github.com/eliottcassidy2000/math/blob/e19235645bf7e44db1c27ca9c667aaba64ffb059/research/additive_seam_exact_256_recursive_fiber_caps_20261213.md) is uniform. Explicitly, translate an anchor representative to zero in the split quadratic lift, let v₀ be its partner, and let x_i and x_i+v_i denote the other four pairs. The four v_i+v₀ are vertical because all v_i have address d. Their polar pairings with the four x_j form I+J over F₂, which is invertible in size four. A common neighboring row hence satisfies four independent affine equations on its address: the pairing with v₀ is one and with each v_i (i>0) is zero. This leaves at most q/16 eligible addresses and two are needed per neighboring fiber.

Affine-plane parity charges one bad crossing for each good–bad fiber pair and at least two for each missing good–good edge. So, including the m internal errors and dropping the nonnegative bad–bad contribution,
```
M ≥ m(n+1) + n(n−5−q/32)/5.
```

## 3. The uniform induction

Let q>640 have an already established sharp second cost in its q/2 halves. If all affine halves are nonoptimal then each costs at least H=M₀(q/2)+3q/16. For every direction M−m_d≥4H: sum both halves over the q/2 normals a with a(d)=1; the edges of direction d count zero, and all other directions count q/4 times. Now 4H=M₀(q)+q/4. If M≤M₀(q)+3q/8, every m_d≤q/8, while max m_d≥ceil(4H/(q−1))≥q/16. Choose that maximum and apply section 2. The right hand side is concave as a function of m, so evaluate its two endpoints. After subtracting the allowed ceiling, the margins at m=q/16 and q/8 are, respectively,
```
q²/2560 − q/4,       13q²/1280 − q/8.
```
Both are positive for q>640. Thus every board at or below the one-row cost must have an optimal half. The matched-half theorem yields the exact minimum and equality masks, and the one-row lemma yields and attains the next cost. This boots the same exact gap for the next rank.

In particular the minimum and next cost at 262,144 rows are 4,294,836,224 and 4,294,934,528. For any rank r in the range, the number of named optimal masks is the Gaussian binomial [r choose 3]_2, since each mask determines its common direction kernel. This is an unrestricted result in the binary covector-board model, not an assertion about arbitrary lifts, A203069 prime patterns, or an absolute shtuka.

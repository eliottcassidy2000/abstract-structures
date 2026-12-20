# Independent noise changes the best two-name panel to a square-root forest

Use the same minimum-depth two-name panel architecture as in the [odd-cycle conditioning theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/6e33f1c3aab3def802728f3a39d2fca32d2273ff/abstract-concepts/gilbreath-two-name-panel-optimal-quadratic-conditioning.md): an empty report, n−1 singleton reports and binom(n,2)−n read-pair reports. Change only the noise criterion. **Trust the empty report exactly** and give every other reported moment independent mean-zero, unit-variance noise. Minimize the largest standard deviation of a reconstructed pair moment. For fixed deletion probability 0<p<1, the sharp leading optimum is
```
p^(−2) n^(5/4) (1+O(n^(−1/2))).
```
An asymptotically optimal unread graph is one triangle rooted at the missing singleton, with about √n star centers attached to the root, each carrying about √n leaves. This is a deterministic panel-design result under the stated noise model, not a statement about actual prime gaps. The two root stars from the adversarial sup-norm problem are not optimal under this noise criterion.

## Reduce the variance to marked inverse-incidence energy

Write r for the missing singleton. Every component of an invertible unread graph is an odd unicycle. For an unread edge e, its inverse unsigned-incidence row α satisfies α_i+α_j=1[ij=e] for unread pairs. If e is on a cycle, α alternates with magnitude 1/2 on that component after cutting e, and is zero outside. For a bridge, α alternates with magnitude 1 on the attached tree side and is zero elsewhere.

Let q_e=α_r, let δ_i=1[i is an endpoint of e], and put D_e=Σ_i(α_i−q_e)² and M=max_e D_e. In the inverse row scaled by p², a singleton i≠r has coefficient
`(n−2−p)(α_i−q_e)+δ_r−δ_i`,
and a read pair ij has coefficient −(α_i+α_j). The empty coefficient does not contribute to noise. Independence means the variance is the sum of the squares of the remaining coefficients. In particular the largest scaled standard deviation is at least (n−2−p)√M−√n. The squared norm of the read-pair portion can also be evaluated without listing all pairs:
```
Σ over read pairs (α_i+α_j)² = (n−2) Σ α_i² + (Σ α_i)² − 1.
```
This follows by removing the unread incidence conditions (one 1 and all other zeros) from the complete pair sum.

## Universal lower bound

First suppose r is on its cycle. Let s be the number of vertices outside its component, and b the number in its component but outside the rooted tree attached at r (including the other cycle vertices). Compare the inverse rows of the two cycle edges incident with r. After choosing their signs so both have α_r=+1/2, their signs are opposite to each other at every one of the b vertices, and identical on the tree at r. Thus the two energies together include b+s/2, giving b+s/2≤2M. Either row also contains s/4, giving s≤4M. In particular b+s≤4M.

Each child of r in its attached tree contributes one unit to either cycle energy, hence there are at most M such children. The bridge from r to that child has α_r=0, so its energy is exactly its subtree size, at most M. The tree at r therefore has at most 1+M² vertices, and n≤1+M²+4M.

If r is off the cycle, use the bridge from r to its parent toward the cycle. Every vertex outside the descendant tree at r contributes one unit to that bridge energy, and every child of r contributes four. There are at most M/4 children, each with subtree size at most M by its own bridge. Hence n≤1+M+M²/4. In particular the off-cycle rooted designs are asymptotically worse by at least a factor √2 in standard deviation.

Together the bounds force M≥√n−O(1), and hence the stated sharp leading lower bound.

## Matching construction

On a triangle rooted at r, attach k star centers directly to r and distribute the n−3 noncycle vertices as evenly as possible among their k stars, including each center in its star size. The largest cycle energy is k+2 (edge opposite r) and the largest bridge energy is the largest star size. Thus
`M=max(k+2,ceil((n−3)/k))`.
Take k≈√n. The triangle energies count only the k centers and at most two other cycle vertices, because every depth-two leaf has the same sign as r. The largest singleton standard deviation is at most (n−2−p)√M+√n, and the pair portion has squared norm O(n²). A directly measured pair has coefficient norm O(√n) after ignoring the empty report, including the case incident to r where the eliminated singleton is replaced by the sum of the others. Combining gives the claimed upper bound. At p=1/2 the scaled unread standard deviation divided by n^(5/4) is about 1.0843, 1.0527 and 1.0288 at n=100,400,1600 for k=10,20,40 respectively.

**Dictionary.** The odd cycle controls the sign of every attached tree; the bridge tests control the size of each branch. Adversarial conditioning balances two worst bridges, while variance conditioning balances the *number* of branches against their *sizes*. Both use the same triangle and incidence inverse, but the change of noise model changes the optimal scale.

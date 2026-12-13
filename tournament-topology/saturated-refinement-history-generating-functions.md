# Counting saturated topology walks and the marked arc flips that lift them

This counts a different object from the [blue/black complement lines](https://github.com/eliottcassidy2000/translations/blob/3d8dd6cc202f7e55a41615e9f4a3091c0e926cdf/tournament-topology/physical-lines-and-reachability.md): saturated coarsenings of the reachability topology on a fixed labeled Hamiltonian spine, and literal single-chord flips that realize them. Start from the ascending transitive tournament, and preserve the spine.

A topology in this chart has consecutive strongly connected blocks, each of size 1 or at least 3. A cover step merges either two adjacent blocks not both singletons, or three consecutive singletons. To see completeness, any bigger merge containing a nonsingleton can first merge it with an adjacent block, and a bigger merge of just singletons can first merge three. These intermediate coarsenings are strict, hence the bigger move is not a cover. The two-block and three-singleton cases have no proper admissible intermediate merge.

Let W(n,k) count saturated topology histories ending in one block, where k of the moves merge three singletons. The length is t=n−1−k. Put
```
F(x,u,z) = sum W(n,k) x^n u^k z^t/t!.
```
The initial condition is F(x,u,0)=x; variables mark vertices, ternary merges and time steps respectively. The exact equation is
```
∂F/∂z = F² − x² + u x³.
```
For a final binary merge, the two contiguous histories can be interleaved arbitrarily, giving the exponential-time product. The term x² would join two singletons and is removed. A final ternary merge can only be the length-one history on three leaves, giving ux³. This equation is also a coefficient recurrence; no analytic convergence is needed.

## Counting the lift, not just its projection

Let L(n,k) instead count literal chord-flip histories, with the same condition of always taking a cover on reachability. When the two adjacent blocks have sizes a,b, every arc across them points forward. Flipping any one of their ab arcs merges the two SCCs. Precisely one of those arcs belongs to the marked spine and is prohibited. Thus the binary multiplicity is **ab−1**, independent of what happened inside the blocks. The three-singleton step flips its lone closing chord. These factors are exact also in reverse: a flip between blocks of a larger span either merges more blocks than specified or is not a cover; an internal flip cannot cause a coarsening to a larger SCC.

Set G(x,u,z)=sum L(n,k)x^n u^k z^t/t! and D=x∂/∂x. The same last-step decomposition gives
```
∂G/∂z = (DG)² − G² + u x³,   G(x,u,0)=x.
```
The coefficients ab−1 already eliminate the forbidden double singleton. This is a concrete matrix-style product rule: the topology merges by the ordinary product, while the underlying chord walk changes its kernel by the two block dimensions.

At order six the length-three paths number **2** on the topology and **16** as labeled chord-flip histories; the length-four paths number **8** and **192**, respectively. Indeed two triples can be formed in either order and then joined in eight ways. With only one ternary merge, the initial triple grows by one adjacent singleton at a time; summing over its position gives 2^(n−3) topology histories, and the number of choices at sizes 3,4,…,n−1 multiplies by (n−2)!. These counts do not identify histories modulo label symmetries or under blue/black quotient edges.

## Shortest saturated walks are tangent numbers

For n=3k+r, r in {0,1,2}, shortest saturated histories have exactly k ternary moves. Their counts have a closed form in the tangent numbers T_j, defined by tan z=sum T_j z^j/j!:
```
W(3k,k)   = T_(2k−1),         k>=1,
W(3k+1,k) = T_(2k+1),
W(3k+2,k) = [T_(2k+3) − (2k+2) T_(2k+1)] / 2.
```
These are shortest among saturated cover histories, not among arbitrary chords (one long chord may skip covers).

For n=3k, the ternary creation moves tile the original line by k consecutive triples, uniquely. Treat each triple as a leaf and each later binary merger as an internal node of a full ordered binary tree. Label all 2k−1 nodes by their chronological positions; each parent is later than its children. Inorder traversal reads an up-down alternating permutation: the peaks are precisely the internal nodes and the valleys the leaves. Conversely the maximum of an alternating word of this orientation is a peak splitting it into two odd alternating words, yielding the tree recursively. This is a bijection, not just an enumeration.

For the remaining cases, mark each triple by w and each left-over singleton by x. The time generating function A satisfies ∂A/∂z=A²−x²+w with A(x,w,0)=x, by the same last-step argument. Write s=√w and A=A₀+xA₁+x²A₂+… as formal series. Solving the first three coefficient equations gives
```
A₀ = s tan(sz),
A₁ = sec²(sz),
A₂ = sec²(sz) tan(sz)/s − (z/2) sec²(sz) − tan(sz)/(2s).
```
For A₂, the inhomogeneous term is A₁²−1; multiply by cos²(sz) and integrate from zero. Using (tan z)'=sec² z and (sec² z)'=2 sec² z tan z gives the displayed three formulas. For example shortest saturated counts at n=6,7,8 are 2,16,88. Ordered atom positions include any possible placement of the r leftover singletons, while the chronology labels track interleavings of independent mergers.

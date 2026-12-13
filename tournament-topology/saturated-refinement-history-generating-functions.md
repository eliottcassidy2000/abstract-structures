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

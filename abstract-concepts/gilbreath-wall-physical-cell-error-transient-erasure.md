# One bad physical cell erases transient return information

In the [binary Gilbreath wall](https://github.com/eliottcassidy2000/math/blob/7397d92fe6156a3d2364e639961e5b356899daa5/research/hadamard-gilbreath-binary-wall-optimal-return-comparisons.md), repeated comparisons can correct wrong reports. A permanently corrupt wall cell is different: reusing that endpoint repeats the same error. Here one cell means one time coordinate of the marked wall; it does not mean corruption of the initial bulk. Assume only comparisons are observable, so complementing the entire wall tape is invisible.

Write the width p=e q with e a power of two and q odd. Under S=1+U, the bulk decomposes as a nilpotent part N of dimension e and an invertible recurrent part R. A Boolean test of the bulk admits a finite worst-case algorithm with even one bad physical cell **iff it is independent of N**. Sufficiency holds for any fixed finite number of bad cells. For example the width-three alternative (0,3) or (1,1) has no finite physical-cell correction scheme, even though its [wrong-report budget](https://github.com/eliottcassidy2000/abstract-structures/blob/83dc94c183e691b4ceb0dfdb73e57c7ad84caaa2/abstract-concepts/gilbreath-binary-wall-alternative-return-parity-and-noisy-budget.md) is five with feedback.

## Why one cell can hide any transient coordinate

Let ℓ be the marked-coordinate functional, and let b_t be the wall bit. The forcing equation is b_t+b_(t+1)=ℓ S^t a over F₂. On N, forcing is zero from time e onward. Normalize the wall signature of a transient difference by complementing if needed so that its tail is zero. Its prefix is then

    x_t = Σ_(i=t)^(e−1) ℓ S^i n       (0≤t<e).

The map from n to this e-bit prefix is an isomorphism. If the prefix is zero, all forcing bits vanish including the tail. Since U=1+S, all ℓ U^t n vanish too; these read every spatial coordinate, so n=0. The domain and range have dimension e.

Hence, at any fixed recurrent state, every one-bit move on an e-cube of prefixes is realizable by a change in the transient bulk. Any classification depending on that prefix has an edge across the classification boundary. The two traces on the edge differ at only one physical time, up to a global complement. One bad cell on one input therefore produces precisely the comparison tape of the other. No adaptive protocol can distinguish them, even if permitted infinitely many comparisons or told the exceptional time and given an erasure there.

Conversely, on R the forcing is periodic and integrating it gives a periodic wall tape (a period for the forcing, doubled if necessary). Choose a common period for all recurrent states, possible because R is finite. The complete comparisons on the late residues determine R: if two late tapes agree modulo global complement, their forcing agrees, and cyclic coordinate observability applied to the difference after time e gives equality in R since S is invertible there. Each comparison of two residues can be repeated on disjoint late endpoints by translating by a common period. With f bad times, at most f comparisons in each such bank can be corrupted; 2f+1 disjoint comparisons suffice by majority. This proves finite sufficiency, not an optimal finite budget for the recurrent case.

## Return predicates

A marked return (t,L) factors as ker(S^t|N) × ker(S^L−1|R), since S^L−1 is invertible on N and S is invertible on R. Thus one exact return tolerates a bad cell precisely when t≥e. For a finite OR of returns, consider any fixed recurrent state. If some applicable return has t≥e, the entire transient fiber is accepted. Otherwise any applicable returns have t<e; their transient kernels are nested, so their union is proper and nonempty. Thus cell tolerance is equivalent to every early return's recurrent kernel being contained in the union of the late returns' recurrent kernels. Equivalently, dropping every early return leaves the predicate unchanged.

The result is about the synthetic binary wall only. It makes no assertion about cooling of actual prime gaps. The distinction from wrong-comparison budgets is structural: the nilpotent part is an unconstrained finite tape, whereas the recurrent part replicates its evidence indefinitely.

# Mixed and dual tensor legs: the module normalizer is the complete rung

This extends the [equal-leg criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/f78865d2c7ccaac290c50a9baf9abdef818de290/concepts/marked-path-jet-comparison/symmetric-tensor-register-one-step-completion.md). The legs do not need to be identical, and an outer symmetry of an individual factor need not be forbidden.

Let S=L₁×⋯×Lₖ, k≥2, where each Lᵢ is finite nonabelian simple. Over F₂ give each Lᵢ a nontrivial absolutely irreducible module Wᵢ, and let V=⊗ Wᵢ with the independent factor actions. Write ρ for the representation and N for the normalizer of ρ(S) in GL(V). Then G=V⋊S is centerless and Aut(G)=V⋊N is complete. In particular, if N=S, the original register is already complete. Otherwise the first complete rung is one step away.

The precise quotient N/S is the stabilizer of the module class [V] in Out(S). In leg language it allows factor permutations together with factor automorphisms exactly when each moved module, after transport, is isomorphic to the module on its destination leg. Thus equal modules can swap without a twist, and a natural–dual pair can swap if the factor isomorphisms also dualize the two legs. A naked swap need not lift.

## Proof

S acts faithfully. The kernel is normal and would contain a simple factor if nontrivial, but every Wᵢ is nontrivial. The commutant in GL(V) is {1}: the commutant in End(V) is the tensor product of the individual scalar commutants, and F₂ has only one nonzero scalar. Hence N embeds in Aut(S) by conjugation. For any automorphism of S preserving [V], its intertwiner belongs to N and is unique. This proves the asserted description of N/S; restricting to a factor gives copies of the corresponding Wᵢ, which verifies the leg criterion.

H¹(S,V)=0 even if the individual H¹(Lᵢ,Wᵢ) are nonzero. A cocycle restricted to Lₖ has class in (⊗_{i<k} Wᵢ)⊗H¹(Lₖ,Wₖ). It is fixed by the other factors by the cocycle equation, but the other tensor legs have no joint fixed vector. Subtract a coboundary to make the cocycle zero on Lₖ. Its remaining values are Lₖ-invariant and therefore zero. In particular V^S=0.

The normal binary subgroup V is characteristic in G, as S has trivial normal 2-core. Automorphisms of G are therefore linear automorphisms of V, automorphisms of S, and crossed homomorphisms, with the first two compatible. This gives V⋊N by the commutant and cocycle calculations; identify V with its inner conjugations, which are faithful.

In N the copy of S is characteristic, because it is the socle. Indeed C_N(S)=1. A minimal nontrivial normal subgroup of N must therefore intersect S and lie inside it. Conversely the products of the simple factors in each N-orbit are minimal normal subgroups and generate S. A normal 2-subgroup of N has trivial intersection with S and hence is trivial. Thus V is still characteristic in V⋊N. Any compatible pair of automorphisms on V and N must be induced by some M∈GL(V) normalizing N, by faithfulness. But such an M also normalizes the characteristic S, so M already belongs to N. Finally H¹(N,V)=0: subtract a coboundary to kill the restriction to S, then the remaining values are S-invariant, so vanish. Consequently every automorphism of V⋊N is inner. Its center is trivial, since its action is faithful and V^N=0.

## Explicit example

Take L=GL₃(F₂) on U=F₂³, and the three legs (U,U,U*). The inverse-transpose outer involution exchanges the two module classes. They are inequivalent, as can be seen by an element of order seven (its characteristic polynomial on U is one irreducible cubic and on U* the reciprocal, distinct cubic). For any permutation of the three factors there is a unique pattern of dualizations that matches these legs. Thus N/S is S₃ even though only the order-two swaps of the two U legs can occur without twisting. The actual normalizer is obtained from the all-natural one by changing the third factor chart by inverse-transpose. This is a marked distinction, not a new abstract group in this specific example. The invariant way to describe it is the stabilizer of [V], not the permutations of the printed leg names.

# Sixth ordinary ternary-wreath rung: a direct factor emerges and the center contracts

Use the [explicit fifth rung](./ternary-wreath-fifth-ordinary-aut-rung-221184.md) and the [kernel action formula](./ternary-wreath-fifth-center-no-direct-factor.md), with B its 512-element kernel and complete quotient K of order 432. There is a splitting of the **nonabelian** factor B from K, even though no central line splits.

## The fifth rung as a direct product

In B the elements with j=0 form an elementary abelian U of order 2^8: their eight bits add under composition, as the restrictions fix y,z and the twists lie in their span. Let q have j=1 and all other free bits zero. It is an involution. Conjugation by q on U is I+N. Since (uq)^2=N(u) and the square formula gives all sixteen central elements, N has rank four and N²=0. In particular Z(B)=ker N=im N and B=U⋊<q>, with four size-two Jordan blocks.

The external K acts trivially on U and sends q to c q for both a,b, where c=Inn(t) is a central element of B; it is trivial on P. Pick u₀∈U with N(u₀)=c. The common action of a,b is therefore conjugation by the involution u₀. Let χ:K→C2 send a,b to 1 and P to zero. The map k↦u₀^χ(k)k is a homomorphism (K fixes u₀) and centralizes B. Thus the fifth rung is B×K.

## Full sixth rung

B is characteristic in B×K: P is its unique Sylow 3-subgroup and C(P)=B×Z(P), whose unique Sylow 2-subgroup is B. Quotient by B gives K. Since K is complete and B commutes with it, one obtains
```
G6 = ( Hom(K,Z(B)) ⋊ Aut(B) ) × K.
```
Indeed an automorphism fixing the quotient has arbitrary restriction α to B and sends k to h(k)k with h∈Hom(K,Z(B)); conversely these formulas give all such automorphisms. The inner copy of K acts trivially on this kernel. K_ab ≅ C2²: the commutator of P kills its center, the element −I kills the remaining coinvariants of P/Z(P), and S_ab is C2².

To compute Aut(B), the subgroup U is characteristic: an abelian subgroup not contained in U has intersection with U of size at most 2^4, since a member outside U centralizes only ker N in U, and has index two over that intersection. Thus U is the unique abelian subgroup of its size. An automorphism restricts to an invertible operator commuting with N and sends q to wq with w∈ker N. Choose U=W⊕Z(B) with N:W→Z(B) the identity in chosen coordinates. The centralizer matrices on U are [[A,0],[C,A]] with A∈GL4(F2) and C arbitrary. Therefore
```
Aut(B) ≅ ( Mat4(F2)_add ⊕ F2^4 ) ⋊ GL4(F2),
G6 ≅ ( (Mat4(F2)_add ⊕ (F2^4)^3) ⋊ GL4(F2) ) × K.
```
GL4 acts on Mat4 by conjugation and on the three vector copies naturally (one from q's twist, two from Hom(K,Z(B))). The additive block acts trivially on the Hom factor because it fixes Z(B) pointwise.

Consequently |G6|=2^28·20160·432=2,337,836,598,558,720. Its center is C2: centralizing the natural vector copies forces A=I, and the only invariant additive elements are scalar matrices (no invariant vectors). Thus the center dimension drops from four to one. The sixth group is not complete; neither indefinite growth nor eventual stabilization follows.

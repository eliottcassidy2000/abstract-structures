# Ramified frame gluing: Smith counts and one-digit pins

The [unramified mixed-precision theorem](https://github.com/eliottcassidy2000/math/blob/6867766f483a5e957d3b27238fa001c08868beeb/research/tournament_frobenius_unipotent_mixed_precision_gluing.md) can check the active graph at each precision independently. This works because the corresponding fixed-group reductions are surjective. Here is an exact algorithm in a ramified logarithmic range, plus an example where checking every level independently fails even though each high-level component has a solution.

## Linear comparison and a global answer over any finite coefficient field

Let O be the integers of a finite extension of Q_p, and let the graph edges carry Q_p-automorphisms of that extension. Use p-power precision, and suppose the integer n satisfies v_p(n)>1/(p−1), e.g. 4|n at p=2. The [local logarithm–exponential isomorphism](https://www.math.columbia.edu/~harris/website/content/2-courses1/1-mathematics-gr6657-spring-2026/cft-notes.pdf#page=34) means that
[
x=\log(1+nt)/n
]
is an automorphism-equivariant bijection O/p^j → O/p^j, carrying the frame operation to addition. It is compatible with reduction: log and exp identify the ideals n p^j O with their respective unit neighborhoods for every j. If edge e:u→v has precision j_e, linear action σ_e and translated logarithmic label b_e, the exact condition is x_v−σ_e x_u=b_e mod p^(j_e).

Choose a Z_p basis of O and scale the e-th block row by p^(h−j_e). This gives one matrix B and one right-hand side b mod p^h. The Smith form over Z_p gives an exact criterion, including at wild ramification: for each nonzero Smith entry of valuation s_i, the transformed b_i must be zero modulo p^min(s_i,h), and for zero rows it must vanish modulo p^h. For D total scalar coordinates and r nonzero Smith entries, the number of full assignments when soluble is
[
p^{h(D-r)+\sum_i\min(s_i,h)}.
]
No lifting across independent level checks is needed; the matrix retains their correlations. This finite criterion does not require that an arbitrary edge label arises from an actual tournament registration.

## Two distinct obstructions in characteristic two precision

Take O=Z_2[θ] with θ²=2 and conjugation σ(θ)=−θ. In logarithmic coordinates x=u+vθ the loop x=b+σ(x) reads 2vθ=b. For b=θ it has no solution, even though b+σ(b)=0 exactly: the corresponding multiplicative translation has norm one. This is not merely an inertia-only example. If O is instead the compositum with the unramified cubic ring and σ acts as Frobenius φ on that ring and as −1 on θ, σ is an actual lift of the residue Frobenius and has order six. The same label θ has cyclic sum zero. The θ-coordinate would require v+φ(v)=1 modulo 2 in F_8; its left side has trace zero and its right side has trace one. So norm one still does not suffice.

In the quadratic example use two full-precision-two self-loops with labels 0 and 2θ, and an identity comparison edge of precision one. Both full-precision components are separately soluble. The entire level-one graph is also soluble: σ is identity modulo 2 and both loop labels vanish. Nonetheless the first high loop forces v even and the second forces v odd; their precision-one equality is impossible. Replacing the precision-one translation by θ gives exactly 32 full assignments (8 choices in the matched u-coordinates and 4 in the v-coordinates). Separate solvability plus norm checks has missed a lower-digit constraint imposed from above.

## A graphical alternative for the wild quadratic case

The u-coordinate just has ordinary additive transport; translations must sum to zero around cycles at each precision, and each component at each digit contributes one free bit. For v the edges are signed translations. At level j choose a tree in each active component and reduce its other edges to root loops r↦εr+β.

- A positive loop requires β=0 modulo 2^j.
- A negative loop requires β even and **pins** r=β/2 modulo 2^(j−1). Keep every such pin at its root, including from future/higher levels.
- For each level j transport all pins of precision at least j inside the active component to its root, and require them to agree modulo 2^j.

These conditions are sufficient. Induct on j: the previous solution already meets every pin modulo 2^(j−1), so every negative loop at the next level is satisfied by any lift of that old root. Positive loops were checked directly. Tree edges therefore extend any choice of the new root digit. A pin of precision at least j selects that digit; otherwise there are exactly two choices. The pin check uses any selected tree; on a compatible lower digit other paths yield the same constraint. Thus the v-coordinate entropy is exactly the sum over digit levels of the number of components with no active pin. The algorithm was checked against literal solution enumeration on 3,072 finite signed graphs (up to three vertices and four digits).

**Lost mark.** Under wild ramification, fixed solutions at high precision can reduce to a proper subset of lower-precision fixed solutions. The new one-digit pins, or their Smith-form equivalents, record exactly this failure in the quadratic case. The comparison is finite, assumes the supplied local edge data and deep logarithmic range, and supplies no global absolute base or descent across places.

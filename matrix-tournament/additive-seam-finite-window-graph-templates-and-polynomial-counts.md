# Every fixed linear seam window has finitely many graph templates

Let q=2^r, M₀=8·binom(q/8,2), and fix C≥0. For large enough r, as a function of C, the masks with at most M₀+Cq bad pairs have a **fixed finite list of unlabeled graph templates**. Their cell sizes are affine functions of q. The number of named masks for each template and each eventual cost branch is an **exact polynomial in q**, with rational coefficients, for all sufficiently large powers of two. This refines the [finite row-edit theorem](https://github.com/eliottcassidy2000/math/blob/93590183c9cd414040cc2cf0dc54634d43cc47b0/research/additive_seam_fixed_linear_window_finite_edit_theorem_20261213.md): that theorem bounds the edits and reduces the set of costs to finite signs; here the templates preserve the **entire** graph and count its labeled realizations. The [3,9,3 graph counts at the fourth, fifth and sixth costs](./additive-seam-fourth-cost-three-unlabeled-shapes.md) are small cases of the dictionary.

## The palette template

Use the finite row-edit theorem to let t≤floor(8C/3) be the number of edited rows. It recovers the original fiber direction K and all edits uniquely from the full mask. Fix an identification of the address space with F₂³⊕K, write k=|K|=q/8, and order the edited rows for counting. Write their addresses as (a_i,u_i) and covectors as (η_i,λ_i), where a_i,η_i have three coordinates, u_i∈K and λ_i∈K*. Use the following finite data:
- all a_i and η_i;
- the kernel of the map from F₂ᵗ sending its standard basis to the u_i;
- the kernel of the map from F₂ᵗ sending its standard basis to the λ_i;
- the pairings B_ij=λ_i(u_j).

For the unedited row (a,u), its bit for bad adjacency to edited row i is
```
1_(a=a_i) + η_i(a+a_i) + λ_i(u_i) + λ_i(u)
```
over F₂. The simultaneous values of the last terms form the image of K→F₂ᵗ, u↦(λ_i(u))_i. This image is the orthogonal complement of the recorded λ-relation kernel. If its dimension is b, each color in the resulting affine support occurs k/2^b times in a full fiber. Subtract one occurrence for each edited row in that fiber, at the color obtained by substituting its address in the displayed unedited-row formula. Thus the cell sizes are affine in q. Within an unedited fiber all pairs are bad; between different unedited fibers none are. Among the edited rows, their original same-fiber flag plus both edit evaluations determines the surviving edge. The pairings and quotient data determine those evaluations. This establishes the palette description.

For large q the edited rows can be recognized purely in the graph: an edited row has bad degree at least q/2−k−t, while an unedited one has degree at most k−1+t. Remove the edited rows to recover eight cliques and their sizes. Their colors relative to the edited rows recover precisely the palette counts, without any affine structure. Consequently the complete unlabeled invariant is the edited graph together with the multisets of eight palette vectors, up to simultaneous permutation of the t edited sites. Two finite templates have equal such invariants for all large q only if their corresponding affine cell-size functions coincide; otherwise a given finite comparison can hold for at most finitely many q. Since the selection by cost uses a linear expression in q with a bounded constant term, its branch membership stabilizes too. This proves eventual stabilization of the unlabeled templates.

## Count the realizations

Fix the kernels and compatible pairings. Let A be the quotient of F₂ᵗ by the u-relation kernel and put a=dim A. Let B be the quotient by the λ-relation kernel, with b=dim B. The pairings give a prescribed map J:B→A* of rank ρ. Distinctness of the edited addresses is checked in the finite quotient data; a covector is zero exactly when both its quotient and its K restrictions are zero.

Realize the u_i by any injection of A into K. There are ∏_(i=0)^(a−1)(k−2^i) choices. The restriction K*→A* is now fixed and surjective, with kernel size k/2^a. To lift J to an injection B→K*, its kernel must map injectively into that annihilator. There are ∏_(j=0)^(b−ρ−1)(k/2^a−2^j) choices for this injection. Choose a complementary basis for B and arbitrarily lift its ρ prescribed images; these choices give (k/2^a)^ρ. Thus the exact ordered count per K is
```
∏_(i<a)(k−2^i) · ∏_(j<b−ρ)(k/2^a−2^j) · (k/2^a)^ρ.
```
The complementary images remain independent after restriction, so there is no additional injectivity condition. All consistent finite data occur for sufficiently large k. Sum this polynomial over the finite ordered data yielding the selected unlabeled type and eventual cost, multiply by the number [r choose 3]_2 of kernels, and divide by t!. Distinct edits and the finite row-edit reconstruction justify the division and avoid any quotient by an unknown stabilizer. This gives the asserted exact named count, of degree at most 2t+3. It counts masks, not choices of the invisible homogeneous covector gauge.

This theorem is for a fixed linear window only. It does not assert stabilization when the allowed excess grows faster than a constant times q.

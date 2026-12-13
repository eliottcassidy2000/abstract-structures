# Two independent obstructions for Frobenius descent of a seam register

This extends the [quotient-valued seam incidence test](https://github.com/eliottcassidy2000/math/blob/65321cae3b321ac4bdfa17e59432833086f25867/research/fermat_periodic_seams_coupled_cycle_obstruction_20261213.md). It treats finite additive registers and a separate projective sign, not an absolute-shtuka construction.

## The exact simultaneous test

Let k=F_q of characteristic p, E=F_{q^m}, and σ be q-power Frobenius on E. Let δ:C⁰→C¹ be the base-defined linear incidence matrix, including any edge quotients or chosen base-linear restrictions. Give β∈C¹_E (the center data) and γ∈C⁰_E (prescribed additive Frobenius shift). Seek b∈C⁰_E with
```
δb=β,          σ(b)−b=γ.
```
A solution exists exactly when all three conditions hold:
1. β∈im δ_E (all coupled spatial-flow tests pass).
2. δγ=σ(β)−β (the edge and Frobenius transports commute).
3. Tr_{E/k}(γ)=0 (the accumulated shift on the entire bank register vanishes).

Necessity is substitution and telescoping. For sufficiency, additive Hilbert 90 gives b₀ with (σ−1)b₀=γ. In each scalar coordinate this follows because the image of σ−1 has dimension m−1 over k and lies in the trace-zero subspace of that same dimension. The trace is nonzero: its polynomial X+X^q+…+X^(q^(m−1)) is not the zero polynomial and has degree below |E|. By condition 2, β−δb₀ is fixed by σ. It lies in the extended image by condition 1, hence lies in the base image (row-reduce over k, or take the base-field cokernel). Add a base-field solution of this residual equation to b₀. The set of solutions is a translate of ker δ over k, not of its extended copy; in particular the exact count is q^dim_k ker δ.

The trace vector in condition 3 always lies in ker δ when condition 2 holds. Therefore every edge can pass the Frobenius check even when the total bank trace is nonzero: it lives precisely in the invisible common-shift register. If the anchored space has ker δ=0 and the prescribed shifts belong to it, condition 3 follows automatically from condition 2. Anchoring is not a legitimate repair if the prescribed shift moves the anchor.

Under E⊂E' with [E':E]=r, keeping the same base σ and the same β,γ, the first two conditions remain invariant and the trace becomes rTr_{E/k}(γ). Therefore a nonzero spatial obstruction in the cokernel persists under every extension; a pure trace obstruction (first two conditions valid) clears exactly when p|r. An example starts with k=E=F₇, δ(b_s,b_t)=b_t−b_s, β=0 and γ=(1,1). The spatial test and edge Frobenius equation pass, but the bank trace is nonzero. Over F_{7^r} a solution appears exactly when 7 divides r, because one needs t^7−t=1 on the common offset. At the first such extension, Frobenius cycles its seven roots by translation.

## Recovering a vanishing quadratic sign upstairs

The raw quadratic character of D∈k* is erased on the original elements in any even-degree extension. It is not erased from the *Frobenius-marked quadratic torsor*. Choose α with α²=D. Then
```
σ(α)/α = D^((q−1)/2) ∈ {+1,−1}.
```
This is independent of the choice of root, and replacing D by a base square times D does not change it. For the cyclic product of three projective determinants it is independent of base homogeneous lifts; a base projectivity multiplies D by the cube of its determinant, up to a square, so it acts with the determinant character on the recovered sign. The extension's own Frobenius is σ^m and reads the mth power of the sign instead. For example D=3 over F₇ becomes a square over F₄₉, yet any square root satisfies α⁷=3³α=−α. Carrying the original Frobenius action, rather than only the raw square status, reconstructs the mark.

These are separate tests. The seam matrix detects a linear gluing class, the bank trace detects additive Frobenius holonomy, and the quadratic torsor detects a sign lost by unmarked base extension. None provides a global arithmetic object on its own.

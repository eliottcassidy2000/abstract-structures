# Two marked vertices recover the oriented Hamilton cut register

This treats the [tournament Hamilton-path spectrum conjecture](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17): the proposed values are all positive odds except 7 and 21. The construction below tests what a marked growth rung preserves; it does not prove the spectrum.

For a labeled tournament T on n≥3, write H for its Hamilton-path count, eᵢ and sᵢ for the counts ending and starting at i, and Pᵢⱼ for the number of ordered covers by two nonempty disjoint directed paths that span T, with first path ending at i and second path starting at j. Set Pᵢᵢ=0. Then:

* All one-vertex readings and the two readings described below for each ordered pair i≠j determine **every entry of P and both endpoint vectors** over the integers.
* The one-vertex readings alone need not do so. The two orientations of the labeled directed triangle have identical responses to every marked one-vertex attachment; the two-vertex signed probes separate them.
* A finite enumeration through six old vertices finds that these same probes separate every pair of **distinct labeled tournaments** with identical one-vertex readings, including pairs that are not just reversals of a directed-triangle module. No general labeled reconstruction is claimed.

## Exact probes

Write F(A,B) for the number of completions of a single formal marker whose allowable old incoming and outgoing neighbors are independent sets A and B; no requirement of complementation in this notation. Cutting at the marker gives
```
F(A,B) = Σ_(i∈A) e_i + Σ_(j∈B) s_j + Σ_(i∈A,j∈B) P_ij.
```
An actual single new vertex reads F(A,V∖A), a quadratic polynomial in the indicators of A. Its constant is H, its linear coefficient at i is ℓᵢ=eᵢ−sᵢ+rowᵢ(P), and its mixed coefficient at i,j is −(Pᵢⱼ+Pⱼᵢ). Hence we need only the empty, singleton and pair reads to recover this polynomial.

To get beyond the symmetric entries, let x beat only i among old vertices, and let y lose only to j among old vertices. Compare the two orientations of the mutual edge. Let Δᵢⱼ=H(x→y)−H(y→x), with all old incidences fixed. Paths not using the mutual edge cancel. The block xy has incoming old set V∖{i} and outgoing old set V∖{j}. The block yx has incoming {j} and outgoing {i}. Thus, writing Rᵢ=rowᵢ(P), Cᵢ=colᵢ(P), B=ΣP and Uᵢ=eᵢ+sᵢ,
```
Δ_ij = 2H+B − U_i−U_j − R_i−C_j + P_ij−P_ji.
```
Put Dᵢ=Rᵢ−Cᵢ, Wᵢⱼ=Δᵢⱼ−Δⱼᵢ. Then Wᵢⱼ=−Dᵢ+Dⱼ+2(Pᵢⱼ−Pⱼᵢ). Since ΣDᵢ=0,
```
D_i = −Σ_(j≠i) W_ij / (n−2).
```
Consequently every skew Pᵢⱼ−Pⱼᵢ is determined. Combining it with the symmetric data recovers P. Substitute into Δ to get Uᵢ+Uⱼ for every pair. Three distinct indices give Uᵢ by half of (Uᵢ+Uⱼ)+(Uᵢ+Uₖ)−(Uⱼ+Uₖ), and ℓᵢ−Rᵢ then separates eᵢ and sᵢ. The divisions are exact for valid input.

## Finite check and limits

The labeled enumeration used edge bits for i<j in lexicographic order, DP for the number of paths with a given subset and final or first vertex, and Pᵢⱼ=Σ_{∅≠S⊊V} end(S,i)start(V∖S,j). The respective numbers of distinct one-vertex polynomials for n=2,3,4,5,6 were 2,7,56,932,31,244. For n=3,4,5,6, the numbers of unordered collision pairs were 1,8,92,1,584. Testing both mutual-edge orientations over ordered distinct i,j separated every collision. This enumeration is not needed for the recovery of the oriented register itself. For example, at n=6 edge masks 1699 and 4172 have identical one-vertex polynomials but no directed-three-cycle module to reverse.

The operation recovers marked data and does not by itself supply an extension that realizes a prescribed count. More generally, k added vertices can interleave with up to k+1 old path blocks, where an empty gap is allowed between consecutive new vertices. A next question is whether a restricted repeatable growth language needs the whole higher-block register or admits a smaller family closed under the transition.

## Three archive connections

- [Prime rigidity and the first symmetric 7p atom](https://github.com/eliottcassidy2000/math/blob/982aa4ff7dd88790aaad96ab0bf1cd4edc1aa95c/session196/symmetry/PROOF.md): the abstract automorphism group constrains divisibility; the named two-marker test retains orientation even when the number of paths alone is unchanged.
- [Physical graft content excludes cofactor seven](https://github.com/eliottcassidy2000/math/blob/982aa4ff7dd88790aaad96ab0bf1cd4edc1aa95c/01-canon/theorems/THM-5107-physical-graft-content-excludes-cofactor-seven.md): a formal gain must still be realized by actual directed attachments. Here both signs are differences of two concrete tournaments, not new counting primitives.
- [Native Gilbreath cut counts](https://github.com/eliottcassidy2000/math/blob/eb5656fde6a075d02d0998270d5c6184b6daef83/research/hardy-gilbreath-native-cut-counts-unimodular-orbit-selectors.md): a cut register becomes observable only after keeping the endpoint names and the integer multiplicities.

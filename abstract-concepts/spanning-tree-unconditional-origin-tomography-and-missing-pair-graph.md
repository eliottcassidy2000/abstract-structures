# Unconditioned origin-spoke tomography and the exact missing-pair rule

[Neményi's marked origin probe](https://github.com/eliottcassidy2000/math/blob/8750be24605f82b73cea9b01188828b8382ab57c/research/nemenyi-retirement-origin-probe-identifies-anisotropic-shores.md) reads both boundary networks by conditioning on no matching edge. There is an alternative that uses only **unconditional first and second spoke inclusion probabilities**. It applies to arbitrary positive conductances and recovers the labeled boundary response, not the hidden network interiors.

Let an origin have one spoke w_i>0 to each of N named boundary sites and no edge directly to an interior site. Reduce the remainder to its boundary response Λ, including any known matching edges, and put L=Λ+diag(w). Write p_i and p_ij for the probabilities that the random weighted spanning tree includes the specified one or two spokes. Then
```
K_ii = p_i,
K_ij = sqrt(p_i p_j−p_ij)  (i≠j),
Λ = diag(sqrt(w)) K^−1 diag(sqrt(w)) − diag(w).
```
In particular the two shore responses are separated after subtracting any known matching edges. If w is unknown but the boundary graph after removing the origin is connected, recover w up to one common scale: sqrt(w) is the unique positive eigenvector of K up to scale, with eigenvalue 1.

**Proof.** Schur reduction changes the tree generating determinant by a factor independent of all spoke weights. Differentiating det L once and twice in distinct w_i gives p_i=w_i(L^−1)_ii and p_ij=w_iw_j[(L^−1)_ii(L^−1)_jj−(L^−1)_ij²]. This is the star-spoke case of the [Burton–Pemantle transfer-impedance formula](https://www2.math.upenn.edu/~pemantle/papers/burton.pdf). The inverse grounded Laplacian is entrywise nonnegative: write L as positive diagonal minus a nonnegative adjacency, and invert by the convergent walk series; strict positivity holds for connected boundary. Thus the square root has its sign fixed. Finally L·1=w, hence K sqrt(w)=sqrt(w); for positive K apply Perron uniqueness. There is no need to observe a rare conditioned tree event.

## Missing-pair pattern: trees and odd unicyclic components only

Suppose w and all p_i are given but some p_ij are not. Draw the graph E of missing pairs. Uniform recovery on arbitrary positive boundary networks is possible **if and only if every component of E is a tree or has exactly one cycle, which is odd**. Isolated vertices count as trees.

Indeed set M_ij=sqrt(w_i w_j)K_ij. It has known row sums w and known diagonal. The unknown symmetric entries are exactly the variables in the unsigned vertex-edge incidence system on E. In a connected component the only possible left-kernel relations satisfy t_i+t_j=0 on each edge. There is one dimension for bipartite components and none otherwise, proving the full-column-rank criterion. Reconstruction can peel leaves, then close the remaining odd cycle by one alternating equation with coefficient 2.

Conversely choose a complete graph with all boundary conductances strictly positive. A nonzero kernel vector yields a small symmetric perturbation of M with zero row sums, zero diagonal and zero at every observed pair. The reconstructed L stays positive definite, with all offdiagonal entries still strictly negative by continuity. Its row sums stay w because the perturbed K still fixes sqrt(w). Thus both nearby responses are valid networks, share all the supplied probabilities, and differ. This necessity is for unrestricted boundary networks; extra known zero edges, such as a prescribed seam sparsity, can improve it.

For N≥3, one may omit exactly N pairs at optimum: choose a spanning triangle with trees attached, meaning a connected spanning unicyclic graph whose cycle is a triangle. So the exact minimum after observing all first moments is binom(N,2)−N second moments. On the four-port example, omit the edges of a triangle and a pendant edge, leaving just two measured pairs. Omitting the four edges of a square instead fails despite the same budget; the legal perturbation alternates signs around that square.

## Three archive connections

- [Row-110 missing parity rank](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/research/cauchy-gilbreath-row110-missing-parity-rank-and-integer-echoes.md): which probes disappear matters beyond how many, and a rank defect gives a concrete invisible perturbation. Here the defects live on missing pairs rather than omitted residues.
- [Complementary Hamilton moments](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/05-knowledge/results/lagrange_apex_complement_moments_odd_cycle_law_20261212.md): linear dependence controls exact information budgets, but its interpretation depends on the measurement carrier. Here row-sum constraints, rather than arbitrary moments, produce the incidence system.
- [Krawtchouk high-minor converse](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/01-canon/theorems/THM-3417-exchangeable-krawtchouk-shell-inversion-and-radial-high-minor-converse.md): a small minor can lose the sign of an underlying interaction. Positive electrical transfer fixes the square-root ambiguity here.

This is inverse boundary tomography for the seam model, not an unrestricted Erdős #600 result.

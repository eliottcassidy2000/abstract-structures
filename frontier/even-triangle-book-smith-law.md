# Even triangle books move the 2-primary shift from cycles to cuts

Let G be a connected undirected graph with n vertices, m edges and cycle rank r=m−n+1. Keep each old edge and add s new triangle vertices on that edge, each joined to its two endpoints. For **even s≥2**, the 2-primary critical group is
```
(C₂)^(m(s−2)+2r) ⊕ direct sum over i=1..n−1 of C_(2^(e_i+1+v₂(s+2))),
```
where e_i are the old reduced-Laplacian Smith valuations, including zero valuations. For every odd ℓ all n−1 old cut exponents instead shift by v_ℓ(s+2), and there are no other ℓ-primary factors. The odd-s peer law is different at 2: m(s−1) local C₂ factors and an increase of 1 on the r old **cycle-Gram** exponents, including its zero valuations.

## Exact even-s elimination

Choose a spanning tree; the integral cycle basis has edge matrix Z=[I;X], where the identity rows are the non-tree edges. Its Gram is G₀=ZᵀZ. In the enlarged graph append the natural oriented triangles to this cycle basis, using signs so each shares the old edge with the same orientation. For each edge their local Gram is 2I_s+J_s, coupling every one to the corresponding row of Z. Pivot the first triangle of each edge over Z₂ at its diagonal value 3. After removing these m units, the residual matrix has a common factor 2/3. In units of 2/3, its old Gram is G₀, the couplings are still the rows of Z repeated, and the edge block is 3I_(s−1)+J_(s−1).

Because s−1 is odd, split the remaining local block into its constant line and zero-sum lattice. The zero-sum part is uncoupled and gives m(s−2) unit factors inside the residual matrix. On the constant lines one can rescale by s−1; up to row and column units the remaining matrix is
```
[G₀   Zᵀ]
[ Z   βI],       β=(s+2)/(s−1).
```
Using Z=[I;X], the block on old cycles and non-tree constant lines is [[G₀,I],[I,βI]], invertible because β is even. It contributes 2r more unit factors inside the residual. The Schur complement on the tree-edge constants is β[I+X(I−βG₀)^(-1)Xᵀ]. Multiplying the bracket on the left by the unit matrix (1−β)I−βXXᵀ produces exactly (1−β)(I+XXᵀ). The latter Gram has the old reduced-Laplacian Smith list: in the rooted vertex-cut basis, the tree incidence submatrix is integral unimodular, and after transforming it to identity the signed non-tree block is −Xᵀ. Restoring the common factor 2/3 shifts these n−1 valuations by 1+v₂(s+2) and turns the residual units into the claimed C₂ copies. At odd primes directly pivot every degree-2 new vertex in the reduced Laplacian; each contributes a unit pivot and the residual is (s+2)L_red/2.

Checks: compared all modulo-256 Smith lists for every spanning-path graph on 2,…,5 vertices (all optional non-path edges) and s=2,4,6,8: 300 cases, all matched. For G=C₃ and s=2 the group at 2 is C₂²⊕C₈², whereas at 3 it remains C₃. For a tree the even-book group at 2 consists of m(s−2) copies of C₂ and m copies of C_(2^(1+v₂(s+2))).

Archive comparisons: [Gauss's one-triangle decoration](https://github.com/eliottcassidy2000/math/commit/48626ce57181a8dd99140c6f875b82743c827215) starts with the cycle/cut dichotomy; [Petersen opposite triangles](https://github.com/eliottcassidy2000/math/commit/24fb33efd610bc39c68fc12f7d022a7cab329f93) marks actual added triangles; and [cycle-sign reads](https://github.com/eliottcassidy2000/math/commit/c8d306884503539266e75dd9167f1b5087996888) motivate retaining the old cycle basis and its edge projection. The new even case has its own parity switch rather than a formal replacement s↦s+1.

# Exact law for simultaneous star deletions in the duad tree model

This generalizes the [conditional nine-clock seam model](nine-clock-petersen-prime-copy-joint-transport.md) at the graph level only. For n≥5, take a uniform spanning tree T of KG(n,2), with duads of n labels and disjointness edges. For any label b remove the n−1 duads through b, and let E_b mean that the remaining induced subtree is connected. The removed star is independent, so E_b holds exactly when all its vertices are leaves of T.

For a fixed t-element set A of labels put m=n−t. Simultaneous success is possible exactly when m≥5. If m≥5 its probability is
```
p_t = τ_m · binom(m−1,2)^(tm) · binom(m,2)^binom(t,2) / τ_n,
```
where τ_j is the spanning-tree count of KG(j,2). Indeed the vertices avoiding A must form a connected core tree; a duad through one deleted label and one core label has binom(m−1,2) distinct neighbors in the core, and a duad through two deleted labels has binom(m,2). All deleted vertices are leaves, so attachments never join two deleted vertices and their choices are independent given the core tree. For m=3 or 4 the core graph is disconnected; for m=2 it is a single vertex, but deleted duads that use one core label cannot attach to it; m≤1 leaves no core. This explains why two Petersen deletions cannot both remain connected at n=6, and why n=7 is the first duad model in which two deletions can both remain connected.

Using the [duad symbol-incidence calculation](https://github.com/eliottcassidy2000/math/blob/0d8544b5afd1590091fe17849e9db764a984969a/research/paley-nine-duad-exchange-six-petersens-and-final-spheres.md) at general j gives
```
τ_j = (j(j−3)/2)^(j−1) · ((j−1)(j−4)/2)^(j(j−3)/2) / binom(j,2).
```
Indeed with symbol-duad incidence H, adjacency is J−HᵀH+I and HHᵀ=(j−2)I+J. Thus on the constants the degree is binom(j−2,2), and on the complements the adjacency eigenvalues are −(j−3) and 1 in the stated multiplicities. The Laplacian matrix-tree formula gives τ_j.

Finally, if Z counts all successful slots, E[binom(Z,t)] = binom(n,t) p_t. Binomial inversion gives the entire law:
```
Pr(Z=k) = Σ_{t≥k} (−1)^(t−k) binom(t,k) binom(n,t) p_t .
```
Take p_t=0 for t>n−5. This is a joint deletion law for one shared random tree, not an independence or new Paley-clock construction.

## Fixed-number asymptotic: these rare events remain negatively correlated

For each fixed t as n→∞,
```
log p_t = −tn − binom(t,2) + O_t(1/n),
p_t / p_1^t → exp(−binom(t,2)).
```
In particular even in a large duad graph the relative cost for two named deletions is e⁻¹ versus multiplying two separate probabilities.

To derive this set N_s=binom(s,2), d_s=(s−2)(s−3)/2 and write q(s)=log d_s. The exact eigenvalue formula gives log τ_s=(N_s−1)q(s)−log N_s+1+O(1/s): the two normalized nonconstant eigenvalue contributions tend to +2 and −1. With m=n−t, group the attachment factors against (N_n−1)q(n) to obtain
```
log p_t = (N_m−1)(q(m)−q(m+t))
        + tm(q(m+1)−q(m+t))
        + binom(t,2)(q(m+2)−q(m+t))
        + O_t(1/m).
```
For fixed j, q(m+j)−q(m)=2j/m+(5j−j²)/m²+O_j(m⁻³). The first term contributes −tm+(t²−3t)/2, the second contributes 2t(1−t), and the third vanishes to this order. Substituting m=n−t gives the claimed constant.

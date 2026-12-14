# A cyclic leftover can require a complete graph of pair reads

The [prime-filtration test](https://github.com/eliottcassidy2000/math/blob/8204d92cd260d75928f031fc82a3a774abaa8723/research/satake_phase_star_repair_prime_filtration_and_mixed_read_gap_20261214.md) gives a three-pair versus one-mixed separation. The gap grows quadratically in the number of nonanchor positions, while the leftover group is still cyclic.

Take k≥3 sites and give each unordered pair {i,j} its own distinct prime q_ij. Let a=∏_{i<j}q_ij, d_i=∏_{j≠i}q_ij, and take the visible support
```
I = {a} ∪ {j_i=a/d_i : i=1,…,k}.
```
The positions j_i are distinct, each divides a, and their gcd is one: each q_ij is absent from the two positions incident to its pair. After all primitive anchor-star reads, the residual counters live in ∏ Z/d_i modulo the diagonal. At prime q_ij exactly two sites survive and the filtration is squarefree. Therefore both the group and its repair budget are explicit:

- A pair read is mandatory at every edge {i,j}, since no other site can carry the q_ij mark. The minimum extra pair count is binom(k,2).
- The leftover group is ∏_{i<j} Z/q_ij, of order a and cyclic. One invariant mixed read suffices, and zero cannot.

To construct that read rather than merely count it, choose integers c_i by CRT, imposing c_i≡1, c_j≡−1 modulo q_ij when i<j, with every other c_l≡0 there. Then Σ c_i is a multiple of a, say aH. Since c_i is zero at every q not incident to i, c_i is divisible by j_i=a/d_i. Use m_i=c_i/j_i, and use −H at anchor a. The total weight is Σ m_i j_i−Ha=0. With the anchor phase set to 1, this monomial reads exp(2πi Σ c_i b_i/a). Testing its kernel modulo q_ij gives b_i−b_j=0 for each pair, exactly the full pair-bank condition. Use trace powers for positive exponents and conjugate powers for negative exponents, with the known magnitudes removed.

This is sharp in terms of the number k of positions: the complete graph is the most pair reads one could ever need. The construction can be indexed by K₄ at k=4: six prime edge labels, a single mixed read, and a triangular-number gap. At any one prime the comparison reduces to a single equality of two counters; the global loss is not an XOR relation spread through unmarked intermediaries. This concerns the phase-equation torus before imposing that the traces arise from a specific packet.

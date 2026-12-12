# The smallest robust signed triangle bank through prescribed roots

Let n≥2m+1, with m≥1, and choose a marked set R of m roots in a labeled tournament. A query returns the signed sum of its three arcs in a named cyclic traversal. Allowed triples must meet R; do not repeat a triple. The target is every induced Hamiltonian-path count (the n-vertex count alone has the same lower bound). Distance m means any two boards giving different target answers disagree on at least m queried values.

**Exact minimum number of reads for distance m:**
```
m * binom(n−m,2) + 2 * binom(m,2) + binom(m,3).
```
Use all triples with exactly one root, all triples within the root set, and all triples with two roots and one of any two fixed nonroots. This recovers the target despite floor((m−1)/2) arbitrary substitutions. It uses fewer probes than the union of all rooted charts unless the discarded two-root triples are already absent. The optimization is for these prescribed roots and stated size range, not arbitrary probe geometries.

## Sharp lower bound

A single reversed edge ij can be the sole difference between a transitive tournament and one with a three-vertex directed cycle and all other strong components singletons: arrange i and j with exactly one vertex between them and flip ij. Their Hamiltonian-path counts are 1 and 3, and precisely the triples containing ij have changed signed values. Thus every edge must be covered by at least m queried triples.

For each nonroot pair, its only allowed observations are the m triples with one root, so all such triples must be present. For each pair of roots, its incidence budget is covered by one unit per two-root triple and three units per root-only triple (summing over root pairs). With at most binom(m,3) root-only triples, the fewest possible additional queries are m*binom(m,2)−2*binom(m,3), which equals 2*binom(m,2)+binom(m,3).

## Distance proof

For a difference of skew arc arrays, call its circulation on triangle ijk c(ijk), keeping signs consistent with the oriented traversal. Let B be the nonroots. For each root r let c_r be its circulation array on pairs in B. For two roots r,s their difference c_r−c_s is a gradient on B, since the nonroot-to-nonroot edge component cancels. Every nonzero gradient on B has support at least |B|−1 (a partition by potential values has at least that many cross edges).

If fewer than m observations of the first type are nonzero, every pair c_r,c_s must coincide, since their difference has smaller support than |B|−1≥m. That common array must be zero, since otherwise it contributes at least one nonzero observation at every root. We may therefore restrict to the exact kernel of the first bank. After subtracting a vertex potential, the difference array is supported solely on root pairs: make all edges from one root zero, which forces every edge within B zero; the remaining roots each have constant difference to B, removable by a potential at that root.

The two marked nonroots then each observe the nonzero root edges directly (up to signs). Let h be their number. If h>0, fix one such edge uv. Of the m−2 root-only triangles containing uv, at most h−1 have another nonzero edge that could cancel it. So the remaining two portions of the bank see at least 2h+max(0,m−1−h)≥m changed readings. When h=0 the difference is entirely a gradient.

Finally for actual tournament signs a gradient difference either vanishes or reverses one complete one-way cut. Indeed every difference is 0 or ±2, so the real-valued potential takes at most two distinct levels; pairs across levels are uniformly oriented and reverse. On every induced subset the path count is the product of the two shore counts in either ordering, since a spanning path must finish the first shore before entering the second. Thus a pure gradient cannot change the target. This is the quotient identified in [Hadamard's rooted circulation argument](https://github.com/eliottcassidy2000/math/blob/e72a854a032a94a654815b32d255fb798543c479/05-knowledge/results/hadamard_tournament_fold_probe_parity_20261212.md); the edge-flip witness also agrees with the [single-root query obstruction](https://github.com/eliottcassidy2000/math/commit/a75e481c7ad36d61a9363aae3b91c4dddbd11ff2). No conclusion about the full Chan–Pak spectrum is claimed.

For one lie, take m=3. At n=7 the optimal such bank has 25 reads, versus 31 for the union of the three full rooted charts. A deterministic 10,000-array smoke test over sizes 3,5,7,9,13 agreed with the all-size distance proof; single-edge flips witness exact distance.

# The combined repair ledger has exactly 128 prime-edit parities

For a uniform minimum spanning repair tree on the 61 optimal span-200 fences, let x_p be the parity of the number of tree edges that edit the residue at p. The full support, regardless of probabilities, is the following affine 7-dimensional binary space:

- x_2=x_3=x_5=x_29=x_59=0; x_7=x_11=x_13=x_19=1.
- x_17=x_43=1+x_23=1+x_31.
- x_37+x_41+x_47+x_53+x_61+x_67+x_71=0.

All 128 solutions occur. The 152-edit cost only gives the overall even parity, which is much weaker.

## What the binary read loses

The low-edit trees alone give 64 parities. Conditioning on either weight-10 inventory gives a different 64-element coset, distinguished by x_17. Conditioning on the weight-3 inventory, on the other hand, does not shrink the support within either coset: its shift is the pair {61,71}, already a direction in the low-edit support. In fact the entire conditional parity distributions agree. The full 24-fence block is exactly uniform on the eight even masks on {41,53,61,71}, with 2,849,934,139,195,392 trees per mask. Convolution preserves invariance under {61,71}, so the weight-3 outcome is statistically independent of the entire parity ledger.

## Exact certificate

Use the [61-fence census](https://github.com/eliottcassidy2000/math/blob/3d1cf9dc5681911e5f2c82d95ca2fe9c62d70e21/research/gilbreath-span-200-optimal-fence-census-and-permutation-components.md) to generate named boards and pairwise distances. At weight w contract every component formed by smaller weights, retain all weight-w edges between distinct components, and keep each original edge as a separate parallel edge. This reproduces [the minimum-tree factorization](https://github.com/eliottcassidy2000/math/blob/fefad9ee11bf2bc8f1390f56d278574f3f95af43/research/gilbreath-minimum-fence-spanning-tree-count-and-seam-law.md) and the [high-edit inventory](https://github.com/eliottcassidy2000/math/blob/6568c50c61d9da46db22d4d8c01a2d6b4b9590c4/research/euler-gilbreath-minimum-fence-high-edit-inventory-law.md). Each connected quotient block contributes a spanning tree independently.

Encode the named edge edits by m_e in F₂²⁰. In a block with v vertices, choose one reference mask m_0 and write every m_e+m_0 in a binary basis of the difference span of rank d. For each y in F₂ᵈ, set edge conductance to (-1)^(y dot (m_e+m_0)), using the difference coordinates. The exact determinant of the reduced signed Laplacian is the Walsh transform of the local tree ledger. Applying the Walsh transform again and dividing by 2^d gives integer counts. Add (v−1)m_0 back to each mask, and XOR-convolve the block distributions. This uses at most 16 signed determinants per block and no spanning-tree enumeration.

| weight | block vertices | difference rank | nonzero parities | tree count |
|---:|---:|---:|---:|---:|
| 2 | 10 | 4 | 15 | 64 |
| 2 | 18 | 3 | 8 | 35846737920 |
| 2 | 24 | 3 | 8 | 22799473113563136 |
| 2 | 4 | 2 | 3 | 4 |
| 2 | 3 | 1 | 1 | 1 |
| 3 | 2 | 1 | 2 | 6 |
| 4 | 2 | 0 | 1 | 4 |
| 6 | 2 | 0 | 1 | 36 |
| 8 | 2 | 0 | 1 | 1 |
| 10 | 2 | 1 | 2 | 6 |
| 13 | 2 | 0 | 1 | 6 |

Total tree count: 6507746990230213245546399667322880. The five weight-two factors XOR-convolve to 64 ledger values. The two possible weight-3 masks differ by {61,71}; the two weight-10 masks differ by {17,23,31,41,43,67}. The four conditioned supports in lexicographic inventory order have pairwise intersections of size

```
64  0 64  0
 0 64  0 64
64  0 64  0
 0 64  0 64
```

This is the [marked-gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) distinction between a named choice and what survives observation. It is an exact finite wheel certificate, not a claim about realizability of the fence as a prime block or about the prime-2 wall.

## Why the full chart is exactly uniform

Nontrivial characters pair by complement, so test a singleton or a two-element cut of the four labels. In the singleton case the [single-label tree count law](https://github.com/eliottcassidy2000/math/blob/4c961f153dec2cdf33994bfa86974b31d34d5fba/research/cauchy-gilbreath-optimal-fence-single-prime-edit-distributions.md) includes a fair binomial factor, killing its parity bias. In the two-element case put s_i=±1 on the labels, two of each. On functions of the position of one fixed offset, the signed permutation-graph Laplacian reduces to the signed K₄ Laplacian with off-diagonal entries −s_i s_j. Since sum s_i=0 it is −ssᵀ, of rank one. The permutation-graph Laplacian thus has extra null vectors and its tree cofactor vanishes. Inverting the eight characters gives exact uniformity.
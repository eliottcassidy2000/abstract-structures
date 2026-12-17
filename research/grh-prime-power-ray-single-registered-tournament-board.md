# One registered tournament board tests every Dirichlet character at a fixed modulus

The [archived exponential graph](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/exponential_graph_mrb_five_vertex_hodge_20261205/README.md) distinguishes integer exponent rays from additive relations. For a Dirichlet explicit formula the von Mangoldt weight selects exactly the prime-based rays p^k. Their residue labels are the k-fold group shifts. This gives a single group-registered board for all characters rather than an unrelated board for every character. The supplied *Primitive Recursive Schanuel* preprint is treated as inspiration about simultaneous precision, not as an input theorem or a GRH proof.

## The board

Fix q, G=(Z/qZ)^×, and n marked smooth compactly supported test functions in logarithmic coordinates. Let M_χ be their n-by-n Hermitian Weil comparison matrix, with quadratic form on span of those tests; normalize the sign so GRH means nonnegativity. Use the [classical explicit-formula interpretation](https://www.numdam.org/articles/10.5802/aif.2311/). For each χ of G use its inducing primitive L-function. These matrices can differ in conductor and parity, and principal/trivial terms must not be dropped.

Define one matrix K indexed by (i,g), with blocks
```
K_ij(g,h) = (1/|G|) Σ_χ M_χ(i,j) χ(g) conjugate(χ(h)).
```
A marked complete graph can orient every pair by any fixed total order, placing K_ij(g,h) on that arc and the conjugate on its reverse. Diagonal weights are vertex marks. This is a weighted tournament, not an assertion that its unmarked orientation detects GRH. There is no separate orientation choice to make across character sectors.

Finite character orthogonality proves that the group Fourier transform block-diagonalizes K into exactly the M_χ. In particular K is positive semidefinite iff every character test on this bank passes, and its negative inertia is the sum of the sector negative inertias. Taking all finite test banks at all moduli gives the Dirichlet-GRH criterion by Weil positivity.

## Where the power-ray marks become literal shifts

A term proportional to χ(p)^k in the prime-side explicit formula, for p not dividing q, becomes the permutation shift on G indexed by p^k (or its inverse according to the Fourier convention). The partner term with the conjugate character becomes the adjoint shift. At p dividing q there is no permutation by p in G; if a character is induced from a smaller conductor and its primitive formula has a nonzero such term, keep it as a sectorwise correction. Likewise lift the conductor, gamma and pole terms by the corresponding character projectors. Omitting those corrections would not be the claimed equivalence. Compact support of the tests and their correlations leaves only finitely many prime powers on any fixed bank.

For illustration, the projector onto even characters is (I+S_{−1})/2 and onto odd characters is (I−S_{−1})/2. A simultaneous coarse average over all residue ports instead projects onto just the trivial character; it loses almost every required block. That is the same named-registration issue as the [tournament tiling seam APB](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ramanujan_tournament_frobenius_registered_seam_tensor_20261212.md).

## A finite stability certificate, not a uniform lower bound

If L is an approximate board retaining the group symmetry, with sectors L_χ, and ||M_χ−L_χ||≤ε for every χ, then λ_min(L)≥ε certifies this bank. A λ_min(L)<−ε in one sector instead certifies a negative test. The operator norm of the combined error is the maximum, not the sum, of sector errors. Thus placing all characters on one board does not multiply the needed precision by the number of characters. It does not furnish the needed positive margin for all possible banks. This runs in parallel to the same registration pattern for finite conjectural searches, where certifying every retained sector is likewise stronger than checking the group average.

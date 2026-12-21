# A low-rank tournament splice can still carry an entire binary word

This is a finite comparison with §1.3 and Part I of [The Tate conjecture for divisors in positive characteristic](https://github.com/openai/math/blob/main/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/paper.pdf), not a verification of its geometric argument. The manuscript assumes a nonalgebraic Tate class, produces Brauer classes of growing order, uses lost sections to make a matrix-rank gap, and amplifies that gap into an approximate addition and exchange operator. The forbidden resource is a bounded sequence of operations built from short lists of small blocks, even with a small relative-rank error. This is more specific than counting outputs or proving a classical bit bound.

## Exact tournament analogue: the common one-way message costs n−1 bits

Use the [terminal-triangle formula](https://github.com/eliottcassidy2000/math/blob/4cee69bcb8cf2a410c6788bb6165d62322f3fcf9/research/hadamard-chan-pak-strong-terminal-triangle-gap-repair.md). Alice holds a width-n chain word b starting in 1, with binary value B. Bob holds one bit choosing t=1 or 2 vertices of a terminal directed triangle which beat the apex. He wants the exact Hamilton path count. The formula is

    H_t(b) = 5 + 6 Q(b) + t(3B + (B mod 2)).

The strong tournaments are genuine on both choices: the apex reaches the first chain vertex, the chain reaches the terminal triangle, and the triangle can return to the apex. Each response separately contains the confounding Ferrers term Q. But Bob can run both decoders on the same one-way message, and their difference is 3B+(B mod 2), strictly increasing in B. Thus the complete response to Bob's two possible inputs distinguishes all 2^(n−1) words. Any deterministic one-way message needs at least n−1 bits, and sending the remaining chain bits attains it.

The numeric response matrix with columns H_1 and H_2 has rank at most two, regardless of n. Small linear dimension bounds the number of coordinates, not the bit cost of their exact values. With public randomness and per-input failure at most ε<1/2, the same argument decodes B on at least a 1−2ε fraction for some fixed public random seed (averaging over words). A fixed-length C-bit one-way message must therefore satisfy 2^C ≥ (1−2ε)2^(n−1).

## What an elementary exact exchange bound does and does not prove

For N-dimensional A and B, exchange has operator Schmidt rank N²: in matrix units it is Σ E_ij ⊗ E_ji, and reshuffling gives a full permutation matrix. An exact block operator with L reusable types of maximum block size d has operator Schmidt rank at most Ld²: expand each type in matrix units on its small block and sum their repeated copies on A. Local operations have rank one in this flattening, and products multiply the upper bounds. A bounded number of short-list, small-block exact operations cannot exchange exponentially large full registers. This counting proof does not depend on any unproved complexity conjecture.

Why not simply allow a low-rank error in that argument? Take Ω=Σ e_i⊗f_i and the rank-one operator ΩΩᵀ. Its ordinary rank is 1 in ambient dimension N², yet it has full operator Schmidt rank N² (reshuffle Σ E_ij⊗E_ij). Thus even a vanishing relative-rank error can look maximal to the exact invariant. The preprint's stronger exchange obstruction is what bridges this gap, not the elementary flattening argument by itself.

A restricted robust version is elementary. If the candidate operator preserves a *single* direct-sum decomposition of A into blocks of dimension at most d, choose a union U of blocks of dimension within d of N/2 and its complementary union V. Restrict the input to U⊗V (identifying the second copy with A) and project the output to V⊗U. The block-preserving operator is zero there and exchange is an isomorphism. Their ordinary rank distance is at least dim(U)dim(V)/N², approaching 1/4 if d=o(N). This does not handle compositions with differing decompositions, arbitrary local interleavings, or Zariski closure, all allowed in the manuscript.

In the tournament research, exact continuation rank is a useful upper bound on the size of a linear register, not a bound on exact bits, and not by itself an obstruction to the existence of a tournament. A Tate-style proof would need a specific counterexample to force a forbidden compression for a specified decoder with a specified error model.

## Sharp ordinary-rank distance for one common decomposition

The previous 1/4 bound for a single preserved decomposition can be improved to an exact formula. Let A=⊕V_i, let B be the identified copy of A, put d_i=dim V_i and N=Σd_i, and let S be exchange. Among *all* operators P preserving every V_i⊗B,

    min rank(S−P) = Σ_(i<j) d_i d_j = (N²−Σ_i d_i²)/2.

This is valid over every field. Restrict the input to U=⊕_(i<j) V_i⊗V_j and project the output onto W=⊕_(i>j) V_i⊗V_j. With W identified back with U via S, the S part becomes the identity. Any P term surviving the projection sends source (i,j) into (i,k) with k<i, which exchange identifies with (k,i). The first index strictly drops. Thus the projected P term is nilpotent, so the projected difference is invertible on U. This gives the lower bound. For equality choose P to agree with S on all V_i⊗V_i and to act as the identity on the off-diagonal ordered pairs. Each unordered pair then contributes exactly d_i d_j to the rank, including in characteristic two.

In particular the minimum relative-rank error approaches **1/2**, not merely 1/4, when max d_i=o(N). This is still a *common invariant decomposition* result; it does not allow interleaved local maps that change that decomposition or the general successive block model of the Tate paper. For the complementary transcript-rectangle argument on classical permutation maps, see the [classical swap audit](https://github.com/eliottcassidy2000/math/blob/b66796d70b3b6eda6341f4fd6635c143d775ef8c/research/erdos-tate-swap-classical-rectangle-rank-distance.md).

### A common flag suffices, and the error budget adds

The same sharp formula already holds if P merely preserves the cumulative flag F_i=(V_1⊕⋯⊕V_i)⊗B, not each separate block. In the projected proof a term from (i,j) can now land at (i',k) with i'≤i; survival in W forces k<i'≤i, so the first index still strictly decreases after exchanging back. The original block-preserving example attains the bound for the larger flag-preserving class as well. Thus any number of successive operations preserving the same flag are covered, even when their individual block decompositions differ.

If factors A_j differ from some common-flag-preserving P_j by relative ranks ε_j, telescoping gives rank distance at most Σ ε_j between their products. Hence if that product approximates exchange within δ, then δ+Σ ε_j≥(1−Σ_i d_i²/N²)/2. This needs an actual common flag, not a new choice of flag for every factor. For Zariski closure there is a weaker direct certificate: the single fixed cut from F_i⊗B/F_i to A/F_i⊗F_i (using the chosen complements) vanishes for every flag operator, so approximants with error ε have cut rank at most εN², a closed condition. Exchange has cut rank dim(F_i|_A)(N−dim(F_i|_A)); a cut close to the midpoint still gives approximately 1/4. The sharp 1/2 claim above is for actual approximants; the triangular rank lower bound alone does not transfer it through closure.

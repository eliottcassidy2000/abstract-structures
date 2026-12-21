# Four wrong bits: a fixed panel needs at least 21 probes

[Euclid's exact replay](https://github.com/eliottcassidy2000/math/blob/717a39a14cc07fde34767eea1a0c8ec0b6bd6f95/research/euclid-chan-pak-k4-four-lie-adaptive-budget.md) recovers any of the 64 labeled K4 cores in 20 adaptive one-bit probes with at most four wrong answers and no physical rereads. No fixed panel of 20 probes can do so. In fact a fixed panel tolerating four wrong bits and s marked erasures needs at least 21+s probes, even if every Boolean query is legal.

## Certificate

The 64 honest report words must have mutual Hamming distance at least 9+s: puncturing disagreements by erasure and splitting the remaining disagreements between the two error budgets would otherwise give a common received word. If the length were at most 20+s, puncture any s coordinates, pad to length 20 and append overall parity. The resulting 64 binary words have length 21 and minimum distance at least 10.

Put u=21−2d for a pair at distance d, and let K_j(d) be the jth binary Krawtchouk polynomial at length 21. In degrees 1–3 it is u, (u²−21)/2, and (u³−61u)/6. The polynomial
```
P(u)=(u−1)(u+11)^2=320+160K_1(d)+42K_2(d)+6K_3(d)
```
has diagonal value 20,480 and is nonpositive at all off-diagonal inner products u≤1. Each sum of K_j over all ordered pairs is nonnegative: on converting a codeword to its sign vector, it is the sum over j-subsets of coordinates of the squared sum of the associated sign monomial over all words. Consequently 320 M² ≤ 20,480 M, where M is the number of words.

Equality for M=64 would force every distinct pair to have u=1 or −11. Let A be the zero-diagonal 0/1 adjacency matrix of the latter pairs. The sign-vector Gram matrix is then G=20I+J−12A. The integer matrix A cannot have eigenvalue 5/3, by its monic integer characteristic polynomial. Thus 20I−12A is invertible, and adding rank-one J leaves rank at least 63. But G is a Gram matrix of vectors in dimension 21. Contradiction.

This provides a strict adaptive-versus-fixed separation for four errors on the same bank. The optimal adaptive length is still between 18 and 20, and the fixed bound has not been shown attainable. Neither side reads an exact Hamilton-path count or proves Chan–Pak.

## Archive comparisons

- [Gilbreath folded XOR banks](https://github.com/eliottcassidy2000/math/blob/bdfc6e8cd1af31d4cc6f3afe2e45d1f8912e8d14/research/gilbreath-folded-three-lie-exact-golay-shortening.md): a shortened Golay code actually attains the three-error bound for a finite language. Here equality in the polynomial counting bound instead demands an impossible integer graph.
- [Moore-57 permutation patch](https://github.com/eliottcassidy2000/math/blob/66c0f94f346ddf7d08944393e8118070ad242050/research/moore57-binary-erasure-permutation-beats-linear-grid-patch.md): a legal binary family can cost less than its full linear relaxation. Here even dropping the legal-probe restriction does not save the fixed panel.
- [Witt quartet Frobenius repair](https://github.com/eliottcassidy2000/math/blob/66c0f94f346ddf7d08944393e8118070ad242050/research/project11_quartet_exact_frobenius_cut_budget.md): four individually liftable marks require two cuts before they lift together under the original equivariance. Here the allowed two pairwise inner products likewise cannot be assembled into the required common object; the exact obstruction is different.

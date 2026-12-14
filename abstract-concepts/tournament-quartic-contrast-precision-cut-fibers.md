# Quartic contrast: three bits preserve every path count, two can fail

Use the [two-newcomer quartic read](https://github.com/eliottcassidy2000/math/commit/955cfced2b41e732865a5b9331f373e50a203e20)
    K_ij=d_i−d_j−(A_ij−A_ji).
This card concerns **the contrast alone**, not a simultaneous bank of other coefficients.

Let M be a modulus with M/gcd(M,2)≥4. If M does not divide n−2, the complete labeled K table modulo M determines the old tournament exactly. If M divides n−2, its fiber is precisely the cyclic rotations of its strong components. In either case it determines every induced Hamiltonian-path count. In particular M=8 works at every order n≥3. The two-bit M=4 table can fail even to determine the full path count.

## Why the precision cutoff is four slots for the half-gradient

For two compatible boards A,B let E=B−A, g_i=sum_j E_ij. Since E is skew and entries are in {-1,0,1}, equality of contrasts means g_i−g_j≡2E_ij mod M. All g_i lie in one coset of the image of multiplication by 2. Divide their differences by 2 in that subgroup: a potential h_i in Z/(M/gcd(M,2)) then satisfies E_ij≡h_i−h_j. All distinct potential values must be adjacent on the corresponding cycle. A cycle with at least four vertices has no triangle, so there are at most two values, which differ by one. If there are two, the change is exactly reversal of a complete directed cut; the reductions of −1 and 1 are distinct. On that cut the actual difference of outdegree changes is ±n, while the skew change is ±2. Thus the contrast changes by ±(n−2) across the cut and is unchanged within either shore. These are all possibilities. Reversing a complete directed cut is cyclic rotation of the component order, and [the path polynomial](https://github.com/eliottcassidy2000/abstract-structures/commit/eb3d51aa0800bc0c31a0fe58003636b401962133) is invariant under that operation.

## Exact mod-four residual test

Modulo four the half-potential is binary, so equality can now allow arbitrary mixed cut switches. If n is odd, a nontrivial switch has g-parities equal to the opposite shore sizes on its two sides, which are different; the table is therefore rigid. If n is even write u for the binary cut and c=A1 mod2. In the two linear slices s=0,1, the possible cuts are exactly
    sum(u)=s,
    (A + diag(c) + (n/2−s−1)I)u is constant over F₂.
Indeed the crossing outdegree at site i equals ((A+diag(c))u)_i mod2. Its degree change modulo four is |u|+(n−2|u|)u_i minus twice that crossing outdegree. Subtract the skew change: modulo four that is 2(u_i−u_j), regardless of the old arrow. The displayed test is precisely equality of the two traces. Complementary cut labels induce the same tournament.

A four-vertex failure of two bits is given by upper-triangle masks 10 and 20 (lexicographic pairs, least significant bit first, 1 means i→j). The mod-four contrast table in upper-triangle order is 003102 for each. Their Hamiltonian path counts are 1 and 5. At order six, masks 240 and 270 read 210302101032030 with respective counts 17 and 23. Thus the extra bit is genuinely necessary for a universally correct power-of-two precision in this quartic gluing protocol. This is distinct from the [two-bit adequacy of anchored triangle traces](https://github.com/eliottcassidy2000/math/commit/5024242baad042d8c187ed98c21d3781ab10234a); the contraction has already projected out a degree coordinate before reduction.

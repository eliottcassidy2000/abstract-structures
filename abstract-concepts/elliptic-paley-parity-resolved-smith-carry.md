# Parity-resolved Smith multiplicities of the Paley elliptic-trace table

[Hadamard's two-anchor Paley table](https://github.com/eliottcassidy2000/math/blob/6449c028342225c330dddd890c5aad4833f87034/research/elliptic-paley-switching-square-smith-carry-law.md) assigns a factor p^(2k) to each multiplicative Fourier index j, including the two seam characters. The two halves under multiplication by −1 have an exact signed imbalance. Let E(z) and O(z) count these factors in the even and odd source sectors, with z marking k. Their sum is Hadamard's polynomial. Their difference is

    p ≡ 1 mod 4:             1−z^f,
    p ≡ 3 mod 4, f odd:       0,
    p ≡ 3 mod 4, f even:      2 z^(f/2)−2 z^f.

For q≡1 mod 4 these are the Smith multiplicity polynomials of the two marked diagonal blocks over Z_p. For q≡3 mod 4 the table swaps the two sectors; these are the equal Smith multiplicities of the two cross blocks, not two diagonal blocks.

## Named sectors

In the coordinate chart with anchors 0,∞, simultaneous reversal c↦−c multiplies a matrix entry by χ(−1). Thus the marked involution either commutes or anticommutes with the table. Its projectors (1±R)/2 are defined over Z_p; this is a local p-adic decomposition, not an assertion of an integral direct sum at 2. On the Teichmüller mode indexed by j, the involution is (−1)^j. The source formula pairs j to j+h with h=(q−1)/2. This preserves or exchanges parity exactly as claimed.

## Signed carry

Put a=(p−1)/2, so each target digit of h is a. In the two-state carry counts of the source, weight a digit of the first word by (−1)^digit. This equals the desired index parity since p is odd. For each incoming/outgoing carry pattern the allowed first digits form an interval. The signed interval sum is zero for even length, or its first sign for odd length. The marked carry matrix therefore becomes

    diag(1,z)                 if a is even,
    [[0,z],[1,0]]             if a is odd.

Close the carry cycle by taking the trace of the f-th power. Remove the two forbidden wrapped zero spellings. Their signed contribution is (1+(−1)^h)z^f: in one the first word is q−1, in the other it is h. Subtraction gives the three displayed polynomials.

## Checks and scope

At q=9 the two exponent-count lists, in k=0,1,2 order, are (2,2,0) versus (2,0,2). At q=27 both are (4,3,3,3). At q=81 both have eight unit factors, yet only the even block has ten factors at k=2, while it has six at k=4 versus eight for the odd block. These are comparisons of marked finite local tables, not BSD regulators or global rank. The [atlas shared-wrap mechanism](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) gains a simple witness: the all-valuation profile alone does not retain source parity.

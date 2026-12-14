# Exactly eight XOR masks fail after cyclic address rotation

Refine [Shannon's simultaneous Pascal wiring](https://github.com/eliottcassidy2000/math/commit/ba388757ec2b79702bce390154ed40186af7b73e). Fix P=2^n>=8. Rotate the n address bits left by one and then XOR by any constant c. This avoids sending a translate of any nonzero submask shape S(b), b<P/2, to another translate of itself if and only if

    c not in D union (D XOR 1),
    D={0,P−1,P/2−1,P/2}.

The sets are disjoint for P>=8. There are exactly P−8 admissible masks. In particular P=8 genuinely requires leaving this entire rotation-plus-XOR family, not just choosing a different XOR constant.

As in the source, bitwise XOR does not change conditional bit entropies under the reversed order induced by rotation. Therefore any collision must use an initial run of ones in b, i.e. an interval of length L=2^k. The output parity must be balanced, so the input interval must straddle a half-address seam equally. After rotating it occupies alternating addresses in the two length-L dyadic blocks at the ends of the address circle. For L>=4, an arbitrary XOR sends any length-L dyadic block to a length-L dyadic block and preserves the alternating structure inside each block (possibly switching its parity). No interval of length L can lie in the image, since even across a shared block boundary an occupied run has length at most two.

For L=2 the seam intervals rotate into the two complementary pairs {0,P−1} and {1,P−2}. Bitwise XOR preserves complementation. A complementary pair is adjacent on the circle exactly when its two labels are one of {0,P−1} or {P/2−1,P/2}. Thus an XOR carries the first pair to a cyclic edge exactly for c in D, and carries the second to one exactly for c in D XOR 1. Both are actual witnesses, proving necessity as well as sufficiency. This classifies a wiring family in the abstract Pascal observation model, not in actual prime contacts.

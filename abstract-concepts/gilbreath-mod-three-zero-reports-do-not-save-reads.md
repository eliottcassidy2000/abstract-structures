# Zero reports do not improve the modulus-three one-error budget

The [three-shore modulus-three theorem](https://github.com/eliottcassidy2000/math/blob/7be718584bc1b08f37b4d45820f5e5c10a98800d/research/gilbreath-conditioned-prime-mask-xor-fixed-modulus-three.md) assumed every ratio read is a unit for every mask. Dropping that condition and allowing the full ternary output {0,1,2} **does not lower** the sharp fixed one-error budget for unrestricted masks. It is still
```
N(M_0)+N(M_1)+N(M_2),   N(K)=min{n:2^(n-K)≥n+1},   N(0)=0.
```
Here M_t is the size of the index shore j≡t mod 3. Repeated prepared reports are allowed. The model uses the same palette lengths in the given dyadic interval and arbitrary fixed divisibility guards.

At any one price address and guard, discard guarded sites, sites beyond the prefix and factors equal to one. After reduction mod 3, the read has a zero-factor subset Z on one shore and a negative-factor subset S on a different shore. It returns zero if the mask hits Z, and otherwise gives the sign (−1)^(mask dot S). Thus its formal three-symbol range might suggest it can simultaneously protect two shores.

Test it instead on three families of subcubes, each anchored at the all-ones mask. In subcube t only the t-th shore is allowed to vary; other shores are all ones. If Z is nonempty on a different shore, the read is constantly zero. If Z is nonempty on the varying shore, the negative subset is fixed: the read has only two possible outputs, zero and one fixed sign. If Z is empty, the read is a binary sign observation on its negative shore and constant on the other two subcubes. Hence each read is informative on **at most one** subcube and on that cube it is binary. This accounts even for rows which can take all three values on the full mask space.

For subcube t, correcting one wrong report implies minimum distance at least three on its 2^(M_t) codewords. Discard constant reads; the surviving coordinates are binary on the subcube. The binary packing bound applies to them even though an adversary could write a third value, since binary errors alone already must be correctable. This requires at least N(M_t) rows allocated to that shore. They cannot be reused in the other two subcubes, so the three bounds add. The unit-only construction already attains them, by implementing shortened Hamming codes on the three shores. The same lower-bound argument works for any distance d, replacing N(M_t) by the minimum length of a binary code of size 2^(M_t) and distance d; the matching upper bound at other distances is not automatic if the best binary code is nonlinear.

For example with four mask bits the exact count remains eleven, not seven, even with zero reports. The reason is the all-ones anchoring, not the number of symbols physically emitted. This is a noise budget for a formal prime-mask oracle; it is not a faster sieve or a prime occurrence result.

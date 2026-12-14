# Exact minimum edits in a Newton prime wheel

Companion to [the radix enumerator](newton-prime-wheel-pascal-zero-enumerator.md) and [the complementary-dimension duality](https://github.com/eliottcassidy2000/math/commit/112f8b7f5e53c474d7e06f5750de8090a0a0ebe5). This counts how few residue evaluations change when a polynomial address is changed, and how many address differences achieve that minimum.

Let D(h,d) be the smallest nonzero Hamming weight of the length p^h Newton code of dimension d, and A(h,d) the number of words of that weight. Put D(h,0)=infinity and A(h,0)=0. At full dimension D=1 and A=p^h(p−1).

For the remaining cases write n=p^(h−1), d=an+b, 0<=b<n. The digit slice at a fixed lower address v has arbitrary coefficients below degree a, and its degree-a coefficient C(v) lies in the smaller code of dimension b. There are exactly two candidate minima, omitting a candidate if its condition fails.

* **Zero top word, a>=1.** The minimum is p−a+1. Exactly one slice is nonzero, with a polynomial having any a−1 distinct roots and any nonzero leading coefficient. The census is n(p−1) binom(p,a−1).
* **Nonzero top word, b>=1.** The minimum is (p−a) D(h−1,b). A minimum top word C must be chosen; each slice where C(v) is nonzero can choose any a distinct roots independently with known leading coefficient. Every other slice is zero. The census is A(h−1,b) binom(p,a)^(D(h−1,b)).

Take the least candidate weight and sum the censuses of those attaining it. All minima described are realizable by choosing roots and forming the corresponding products. Conversely a polynomial of degree a cannot vanish on more than a sites unless zero; the top word forces at least its weight in active slices, each paying this exact cost. With zero top word the active slices pay the degree-(a−1) cost instead. This proves the list exhaustive. It also gives the exact support shape as a recursive marked lower word with independently chosen root sets. For p=3, h=2, d=7, the zero-top candidate has weight 2 and contributes 18 words; the nonzero-top candidate has weight 3. For d=8 the second type really ties the first at weight 2 and contributes another 54 words, for 72 in total (equivalently, choose two coordinates and one of two opposing pairs of signs).

This is a statement about address differences in the residue code. It ensures recovery under fewer than D erasures at known positions, or fewer than D/2 unknown errors, using the standard minimum-distance argument. It does not assert that edits preserve primality, positivity or a real winner cone.

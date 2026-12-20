# The natural symmetric palette: parity gives way to the zero-fixed-point test at seven colors

Use [Euclid’s count likelihood](https://github.com/eliottcassidy2000/abstract-structures/blob/63fc3612d473f2cbc7bfc2309d90b6a371364829/abstract-concepts/gilbreath-palette-ring-tv-visible-character-quotient.md) on a product-one ring of m returns. Fix n≥4 and at each return read Z=number of fixed points in the natural S_n palette. With P the joint law and P₀ the independent count law, there is an exact dominant mode:
```
TV(P,P₀) = (d²/2) a_n^m + O_n(b_n^m),       b_n < a_n,
n=4,5,6: d=1,   a_n=[(n−2)2^(n−1)+2]/n!,
n≥7:     d=n−1, a_n=2D_n/[n!(n−1)],
```
where D_n is the derangement count. One bit at each site attains the same leading asymptotic. At n≥7 it is just Z=0 versus Z>0; for n=4,5,6 it is the sign of E[sgn(g)|Z]. No one-bit transformation can improve the leading constant by data processing.

For a real irreducible χ with degree d, set a(χ)=E|E[χ(g)/d|Z]|. Its term in Euclid’s likelihood has L¹ norm d² a(χ)^m. If one mode is strictly dominant, reverse triangle inequality gives the expansion. Reporting the sign of its conditional expectation preserves that term's L¹ norm exactly, while it does not increase the remainder. For the standard character χ=Z−1 the mean is zero and its only negative value occurs at Z=0, giving the displayed a_n. Its sign twist is strictly smaller by the triangle inequality: the Z=0 fiber contains both parities for n≥4 and χ is constant and nonzero there. For the sign character, the signed derangement count on r moved points is (−1)^(r−1)(r−1) for every r≥0, interpreting r=0 as +1. This follows by inclusion-exclusion, since the signed sum on S_j vanishes for j≥2. Summing binom(n,r)|r−1| gives (n−2)2^(n−1)+2.

For n≥9 all remaining degrees are at least n(n−3)/2, by [Rasala’s minimal-degree theorem](https://doi.org/10.1016/0021-8693(77)90366-0) (see also [the stated degree bounds, Lemma 3.1](https://msp.org/ant/2015/9-3/ant-v9-n3-p04-s.pdf#page=8)). Orthogonality gives a(χ)≤1/d, and 2/[n(n−3)]<2/[3(n−1)]<a_n since D_n/n!>1/3 for n≥4. The sign rate already lies below 2/[3(n−1)] at n=7 and decreases faster than that bound: its numerator B_n satisfies B_(n+1)=2B_n+2^n−2≤(5/2)B_n for n≥6, so its rate ratio is at most 5/[2(n+1)].

The small sizes were checked exactly by the Murnaghan–Nakayama recursion over partitions, with orthogonality of every generated row and pair independently checked. Below, the scores are listed multiplied by n!, in descending order:
```
n    top partition   top       next
4    (1^4)            18        16/2
5    (1^5)            50        88/4
6    (1^6)           130       530/5
7    (6,1)          3708/6     322
8    (7,1)         29666/7   22160/20
```
For replay, take each cycle partition μ with class size n!/∏_j j^(m_j)m_j!, and add that size times χ_λ(μ) to bin m₁. Sum absolute bin totals and divide by d_λ. The character recursion removes connected skew partitions of the prescribed cycle length without a 2-by-2 square, with sign (−1)^(number of rows−1). Comparing the resulting rational scores gives the strict gap.

## Three archive lenses

- [Left-factorial Newton-slope separation](https://github.com/eliottcassidy2000/math/blob/08bd262d31320a09a4f879b3b90edd65cb3cef7a/01-canon/theorems/THM-3138-left-factorial-resonance-newton-slope-separation.md): ordinary derangements give the standard rate; signed derangements come from the same inclusion-exclusion but retain only the last two terms. This is a dominance comparison, not a Kurepa divisibility claim.
- [Half-characteristic polynomial TV](https://github.com/eliottcassidy2000/math/blob/08bd262d31320a09a4f879b3b90edd65cb3cef7a/research/even-palette-half-polynomial-tv-second-order.md): as in its no-root/one-root test, a coarsened zero-event can attain the leading likelihood even when it forgets higher-order factors. Here the zero event attains the leading term exactly for each m before the other modes are added.
- [Moore determinant cycle decoding](https://github.com/eliottcassidy2000/math/blob/08bd262d31320a09a4f879b3b90edd65cb3cef7a/research/moore57-erased-matching-factoring-free-at-two.md): the derangement stratum there keeps cycle lengths, while this report intentionally forgets all lengths. At n≥7 the large ring's leading term needs only *membership* in that stratum; the full cycle partition can still carry much more information, as in [Shannon’s power-return model](https://github.com/eliottcassidy2000/math/blob/0f342e29fced4546904b9aede74a3551b0a17081/research/shannon-moore-palette-full-return-torsion-index-identification.md).

The result concerns independent uniform group labels subject to one product relation, not actual consecutive primes. A next test is the exact finite-length loss of the one-bit report after the dominant mode is retained.

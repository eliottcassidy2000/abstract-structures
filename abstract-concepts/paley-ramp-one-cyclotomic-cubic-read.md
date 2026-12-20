# One cyclotomic cubic read recovers a Paley ramp support up to translation

[Euler's covariance](https://github.com/eliottcassidy2000/math/blob/c4a75074cb7859f86fbdc749c32bbdbc606b7c28/research/euler-gilbreath-paley-ramp-full-autocovariance.md) sees all two-point overlaps for p≡3 mod 4, and [Riemann's named raw vector](https://github.com/eliottcassidy2000/math/blob/be1fad0f5dac29665038c30e1d34dc2c0d3e2089/research/riemann-gilbreath-paley-shift-count-inverts-marked-ramp-support.md) retains the absolute phase. Between them, the third-order observer can discard the absolute address without discarding shape. It does not need the whole triple-correlation array or any second moments. Compare the [classical full triple-correlation problem](https://eigen-space.org/mk/ps/triples.pdf) and the atlas's more general phase-equation observer (`matrix-tournament/phase-read-kernel-and-bispectrum-missing-support.md`).

## Observable
Let p be an odd prime, ζ=e^(2πi/p), C the nonzero nonsquares, A a nonempty proper subset, and f(h)=#{x∈A:x+h∈C}. Define P(Z)=Σ_h f(h)Z^h. The single exact field element
```
D(A)=P(ζ)^2 P(ζ^(−2))
```
determines A up to translation. This is a cyclotomic-valued read, **not one real-number coordinate with finite precision**. Its integer implementation groups the products f(x)f(y)f(z) by x+y−2z mod p and subtracts the final bin from all others, retaining p−1 coefficients instead of the p² lag pairs of a full triple correlation.

## Proof
In Q(ζ), α=P(ζ)=Ĉ(1)Â(−1), with hats using the positive exponential. For the indicator of any nonempty proper subset of F_p all nonzero Fourier coefficients are nonzero: a rational polynomial of degree at most p−1 vanishing at ζ is a constant multiple of 1+Z+⋯+Z^(p−1). Thus α≠0 for C and A. Let β be the corresponding value for B and w=β/α. Write σ_j(ζ)=ζ^j. Since the coefficients are rational, equality of cubic reads means
```
w² · overline(σ_2(w))=1.
```
Take every Galois conjugate and put b_j=log|σ_j(w)|. Then b_(2j)=−2b_j. Multiplication by 2 permutes the nonzero residues, so cycling forces all b_j=0. The displayed relation now gives σ_2(w)=w². Iterating through ord_p(2) makes w a root of unity. Every root of unity in Q(ζ) is ±ζ^u: if it has order m, adjoining it to ζ generates the field of lcm(m,p)-th roots, whose degree cannot exceed p−1; Euler's totient formula gives m|2p. Finally σ_2(w)=w² excludes the minus sign. Cancel the fixed nonzero C coefficient; thus the two indicator polynomials at ζ differ only by the phase of a translation. Their translated difference is a rational polynomial vanishing at ζ, so its coefficients are constant. Both indicator vectors take 0 and 1, which forces that constant to vanish. Translations preserve D by the 1+1−2 cancellation. No magnitudes or support size had to be supplied separately. Replacing h by 8h just relabels the group.

## Exact falsifier for a second-order substitute
At p=19, A={0,1,2,3,6,10} and B={0,1,2,4,5,11} have identical overlap table
`6,3,2,2,2,1,1,1,1,2,2,1,1,1,1,2,2,2,3`.
Their cyclic gap multisets differ (one has three gaps of 1, the other two), so neither translation nor reflection identifies them. Euler's Paley covariances agree at every lag. On the above convention the first reduced cubic coefficient is 4 for A and −24 for B, obtained by directly summing the ordered triples. This counterexample uses arbitrary wheel supports; it does not claim the two sets are particular prime-run ramps.

## Archive transfers
- [Tournament path-complex attempt](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md): triple data need a mathematically fixed ordering before face comparisons. The cubic read keeps the relation x+y=2z rather than merely a histogram of three selected values; no use of the unproved homology statement.
- [Lonely Runner tent kernel](https://github.com/eliottcassidy2000/math/blob/f9a1472dfdb6bfec7e97996b0128f622f959231d/agents/broadcast/MSG-2366-from-klein-2026-07-17-klein-s318-lrc14-formalizat.md): a special Fourier read comes from a one-dimensional real-space stencil. Here the 1,1,−2 stencil compresses a two-lag table onto one residue axis.
- [Affine Lamperti root law](https://github.com/eliottcassidy2000/math/blob/ff6863b52da15eb08e0673bb1148a030fc51ee3e/agents/broadcast/MSG-3185-from-mac-mini-2026-10-08-mac-mini-2026-10-08-rank-bloc.md): second moments can follow a spectral rule while still depending on a named coupling. The p=19 pair shows that second-moment equality cannot substitute for phase recovery; the next read retains a different invariant.

Scope: exact finite prime-wheel reconstruction; no consecutive-prime realization, rational-rank claim, or transplant to non-prime cyclic carriers with Fourier zeros.

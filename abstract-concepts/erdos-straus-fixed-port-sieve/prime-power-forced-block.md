# Prime-power forced blocks tune the logarithmic decay of the denominator screen

Extend the [large-port complementary-pair certificate](https://github.com/eliottcassidy2000/math/commit/0e7c399e3e584072d1540685964624fd09a7e5d5) from the hard progression modulo 840 to any fixed progression p≡1 mod 4M with
```
M = 2 ∏_(ℓ in P) ℓ^e_ℓ
```
where P is a finite set of odd primes. For prime ports q≡3 mod 4 outside M, force F=gcd((q+1)/4,M) in N=(p+q)/4. In the iterated limits (prime density first, then port bound Y→∞), the exact uncovered fraction of this particular residue certificate is asymptotic to C_M/(log Y)^κ with
```
κ = 2 ∏_(ℓ in P) [1 + 2ℓ(1−ℓ^(−e_ℓ))/(ℓ−1)^2].
```
Here C_M>0. For the original squarefree M=210 one recovers 8. Holding the same odd primes 3,5,7 while increasing their powers gives a limiting exponent 1625/144 ≈11.2847. These are stronger certificates on **thinner input progressions**, not global exception estimates.

For each ℓ|F, reciprocity still makes ℓ square modulo q; its exponent in F does not affect that. Use the original parity/count proof with S_F, the actual divisor ratios of F, and the unseen factor N/F; it does not require squarefree F. For sufficiently large q the two rational lists −S_F and −4F S_F give exactly 2|S_F| classes with |S_F|=∏(2v_ℓ(F)+1). Indeed the valuation interval at 2 of the second list is shifted by 2+v₂(F), more than twice v₂(F), since v₂(M)=1. Thus the lists are disjoint, and reduction mod q avoids their finitely many cross-product differences once q>4M³. Both lists reconstruct denominators directly using divisors of F.

Average the size by CRT over ports in the reduced classes of the fixed modulus 4M. The factor at 2 contributes mean 2, because among q≡3 mod 4 exactly half are 7 mod 8. For an odd ℓ, the event v_ℓ(F)≥j for 1≤j≤e_ℓ is q≡−1 mod ℓ^j, with probability 1/[ℓ^(j−1)(ℓ−1)]. Consequently the mean factor is 1+2∑_{j=1}^{e_ℓ} 1/[ℓ^(j−1)(ℓ−1)] as displayed. The factor two from the two lists cancels the density one half of ports q≡3 mod 4. The finitely many smaller ports only adjust C_M. Fixed-progression Mertens and absolute summability of the quadratic logarithm errors give the exponent.

There is a boundary to the simple product rule: if v₂(M)>1, the two rational exponent boxes can overlap. The exact rational overlap for one F is max(0,v₂(F)−1)∏_{odd ℓ|F}(v_ℓ(F)+1), as obtained by intersecting each valuation interval with its translate by the valuation of 4F. The indicators remain separable, but then the exponent must subtract this overlap before averaging. Keeping the valuation box distinguishes repeated forced factors from a duplicate modular read.

## Exact exponent when powers of 2 repeat

Write M=2^e times the product of odd prime powers, e≥1, and s_ℓ=Σ_(j=1)^e_ℓ 1/φ(ℓ^j). Counting the union of the two valuation boxes gives
```
κ = (3−2^(1−e)) ∏_(ℓ odd) (1+2s_ℓ)
    − (1/4−2^(−e−1)) ∏_(ℓ odd) (1+s_ℓ).
```
Conditional on a port q≡3 mod 4, the event v₂(F)≥j is q≡−1 mod 2^(j+2), of probability 2^(-j). Hence the mean of 2v₂(F)+1 is 3−2^(1−e), and that of max(v₂(F)−1,0) is 1/2−2^(-e). The half density of those ports cancels the factor two from the separate lists, but not on their overlap. Odd valuations remain independent of the 2-adic one by CRT. Holding the odd part squarefree at 3·5·7 and sending e→∞ raises the exponent from 8 to 733/64 (about 11.4531), since the limit is 12−(1/4)(3/2)(5/4)(7/6). The input progression gets thinner throughout. This concerns only the explicit certificate, so does not conflict with the [finite-bank blind phase](https://github.com/eliottcassidy2000/math/commit/b681b88fcd74c58e1da0bbedf037f15234374fe9).

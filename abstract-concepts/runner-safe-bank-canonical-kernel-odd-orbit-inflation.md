# The canonical safe-bank kernel, and every positive dyadic inflation depth on physical orbit clocks

The [largest-survivor law](https://github.com/eliottcassidy2000/math/blob/39615172fcb30828fdfdf1d25ad682e731969759/research/lonely-runner-safe-orbit-smith-largest-survivor-law.md) determines the groups before and after adjoining one raw row. The [marked lattice](../concepts/marked-integral-lattice/README.md) asks a further question: which subgroup is removed, and does the quotient split? In this case the answer is intrinsic, and the physical consecutive-power construction realizes every positive inflation depth.

## Canonical kernel and splitting

Write G=coker(diag(a)−1 b^T) in the row convention, with gcd(a_i,b_i)=1 and nonzero determinant. The quotient B obtained by adding any raw row is G/⟨J⟩, where J=Σb_i t_i=a_i t_i for every i. Write L=lcm(a_i). Since the raw bank modulo J has order ∏a_i/L, the determinant lemma gives the exact kernel size
```
K = |⟨J⟩| = L |1−Σ b_i/a_i|.
```
At a prime p put e=v_p(L), h=v_p(K). If e=0, the p-primary kernel is the entire (cyclic or trivial) p-primary part of G. If e>0 is attained uniquely, h=0 by the largest-survivor law. Otherwise, when h>0, the largest safe exponent is e+h and every other exponent is ≤e. Since J is a multiple of p^e using a maximizing index, its p-primary component generates exactly p^e G_p, the unique subgroup obtained by multiplying the whole p-primary group by p^e. This also covers e=0 and h=0. When both e and h are positive the quotient does not split: all elements of ⟨J⟩_p lie in pG_p, whereas a nonzero cyclic direct summand cannot lie in pG_p. At every other prime the sequence splits trivially, so it splits globally iff gcd(K,L)=1.

## Physical orbit count and odd-orbit forcing

Use [the actual CRT speeds and threshold](https://github.com/eliottcassidy2000/math/blob/77f1d4ea4a4fba5d8f1bc8faff82e349fb0e91d6/research/ramanujan-lonely-runner-joined-crt-orbit-smith-law.md): n columns, m=2n+1 rows, radius 1/(2n), speeds (1,u^j) in CRT coordinates, j=0,…,R−1. Let s count orbits of length ≤R, let D be the total length of all longer orbits, and put g=gcd(R, all longer lengths). Because b_i/a_i=d_i/min(R,d_i), one has
```
L=R/g,  K=(D+(s−1)R)/g
```
whenever the presentation has nonzero determinant and at least one long orbit. For an even R and any odd long orbit, g is odd. Odd long orbits come in disjoint equal-length pairs under negation: an involution on an odd cyclic orbit commuting with its cycle must be the identity, which would make every residue on it fixed under negation, impossible for a long orbit since the negation-fixed residues have multiplier orbit length one. Thus D is even, h≥1, and the dyadic extension does not split.

For a sharp family take R=2, n=13^a, and lift the simple cube root u=3 mod 13. Only 0 is fixed; the r=(n−1)/3 other orbits have length 3. Then L=2, K=n−1, and the safe finite group is (Z/2)^(r−2) ⊕ Z/[2(n−1)], while the combined bank gives (Z/2)^(r−1). The depth is h=v₂(13^a−1)=2+v₂(a): odd exponents give 2, and every doubling increases the valuation by one since every power of 13 is 1 mod 4. This realizes every h≥2 by a power-of-two a. With n=7 and u=2, the same calculation gives h=1, safe group Z/12 and combined group Z/2. Thus two physical speeds already realize every positive h, with varying radius, not fixed radius 1/16. The sharp exponent is e+h, while a single raw row still suffices to remove the entire kernel. The next test is whether all h can be realized at fixed radius 1/16 in a corresponding non-split physical family.

## Three archive transfers

- [Four-comb toothpick ray](https://github.com/eliottcassidy2000/math/blob/2a9924cedca1f7e1a2665d4363835eb446efb2ff/01-canon/theorems/THM-1127-four-comb-toothpick-self-similarity.md): its exact infinite tail requires a fixed core, not a uniform closure. The analogue here is to hold the two-power template fixed and vary only the prime-power column factor, explicitly accounting for the changing radius.
- [Rooted Fibonacci tournament enumeration](https://github.com/eliottcassidy2000/math/blob/2a9924cedca1f7e1a2665d4363835eb446efb2ff/session197/lowcycle/FIBONACCI_CLASS.md): a named initial strong component makes its decomposition canonical, independent of the construction history. Here p^e G_p is similarly recoverable from the group itself; selecting a different raw row does not select a different subgroup.
- [Level-11 signed isogeny cycles](https://github.com/eliottcassidy2000/math/blob/2a9924cedca1f7e1a2665d4363835eb446efb2ff/05-knowledge/results/weil_level11_isogeny_signed_cycle_fibres_20261211.md): the divided leading sum separates fibers with the same target clock. Here the retained leading sum is D/g modulo 2 in the even-window odd-orbit case; negation pairing forces it to vanish, so the first extra digit is mandatory.

# Sharp maximal order of the thin-shore critical moment

Take the gcd H of the cycle lengths in a uniform derangement on n names, and remove the n-cycle contribution. In this finite matching model put M(n)=E[H²; H<n]. Extending [Nemenyi's uniform harmonic divisor formula](https://github.com/eliottcassidy2000/math/blob/b041c95604d4063f144a395f9bfd43d34206cae5/research/nemenyi-gilbreath-thin-shore-critical-second-moment.md), the sharp maximal-order constants are

    limsup M(n)/(log log n)² = e^(1+γ)/ζ(2) = 2.943252794…,
    limsup over squarefree n M(n)/(log log n)²
      = e^(1+γ) ∏_p (1−2/p²+1/p³) ≈ 2.07335176.

The first is attained asymptotically on n=lcm(1,…,L); the second on the primorials. Thus the repeated prime powers distinguish the leading constants even though both sequences have the same prime supports at each cutoff L. This is not a statement about torsion masks realized by consecutive prime gaps.

## Euler product and logarithmic derivative

Write w_n(k)=∏_{p|n/k}(1−p⁻²) for k|n. Since h_{k−1}=log k+γ+O(1/k) even at k=1, the harmonic divisor formula yields uniformly

    M(n)=1+e A(n)[γ+B(n)]+O(1),
    A(n)=Σ_{k|n} w_n(k)/k,
    B(n)=A(n)⁻¹ Σ_{k|n} w_n(k) log(k)/k.

The absolute O(1) follows from Σ 1/k²<∞. If p^a exactly divides n then the local weights for j=0,…,a−1 are (1−p⁻²)p^(−j), with terminal weight p^(−a) at j=a. Their sum is

    A_p(a)=1+1/p−1/p^(a+1).

Therefore A is the product of these local sums, and B is the sum of local weighted mean exponents b_p(a) times log p. The limiting local mean is 1/(p−1); the truncated mean never exceeds it. To see the latter, truncate the infinite geometric weights by replacing the entire tail at j≥a by an atom of smaller mass at j=a, lowering both its position and its share of the total weight. For a=1 one has b_p(1)=1/[p A_p(1)]=1/(p−1)+O(p⁻²). Direct enumeration of all divisors of n for 2≤n≤2500 independently checked both product expressions (maximum numerical discrepancy below 2e−15).

## Uniform upper bounds

Set y=log n. Removing primes p>y from A has relative cost 1+o(1): Σ_{p|n,p>y}1/p≤log n/(y log y). Their contribution to B is O(1), since Σ_{p|n,p>y}log p/(p−1)≤log n/(y−1). Apply [Mertens's prime sum and product theorems](https://doi.org/10.1515/crll.1874.78.46) to the remaining primes. They give B≤log y+O(1) and

    A(n) ≤ (1+o(1)) ∏_{p≤y}(1+1/p)
         ∼ (e^γ/ζ(2)) log y.

On squarefree n replace each factor by 1+1/p−1/p², which differs after removing the Mertens product by the convergent Euler factor 1−2/p²+1/p³. These two upper bounds prove the asserted limsup upper constants.

## Attainment

For the LCM sequence, p≤L has a=floor(log L/log p). The local mass missing from its limiting geometric series is p^(−a−1)<1/L. Thus the relative loss in A is o(1) by π(L)=O(L/log L). The missing normalized first moment in B is O((a+1)log(p) p^(−a−1)) per p: sum the geometric tail and take account of the smaller mass. Its total is O(1) by the same prime-counting bound and (a+1)log p≤2 log L. Hence B=log L+O(1) and A∼(e^γ/ζ(2)) log L. Chebyshev's order estimates give log log n=log L+O(1) on the LCM sequence; no prime number theorem error term is needed.

For the primorials a=1 everywhere and the formula for b_p(1) differs from 1/(p−1) by an absolutely summable amount after weighting by log p. Consequently B=log L+O(1), while A attains the squarefree product asymptotically. The same Chebyshev comparison applies.

## Archive lenses

- [May's anti-Bohr boundary atlas](https://github.com/eliottcassidy2000/math/blob/16b884fb6f302abc772538ba2f2c3dca413946d4/07-reflections/lrc-analogy-atlas-s450.md): an apparent analogue is useful only with the preserved data named; here the moment retains the divisor profile, not just the limiting gcd.
- [September's squarefree discriminant obstruction](https://github.com/eliottcassidy2000/math/blob/a505a94dfb03e265d591862fd97ee069455be746/05-knowledge/results/continuing15_20260909_squarefree_quadratic_witness.md): a separate setting where squarefreeness removes possibilities without making the unrestricted statement false.
- [November's aliquot exponent sieve](https://github.com/eliottcassidy2000/math/blob/52e108f2aff6e97eb3e2ee158f2fb4073dc1ad8f/05-knowledge/results/aliquot_mahler_exponent_sieve_20261130/README.md): local exponent data survives a coarse aggregation and changes the sharp output; the present effect is encoded precisely by the last term of A_p(a).

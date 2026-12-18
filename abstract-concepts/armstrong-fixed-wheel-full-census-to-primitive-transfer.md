# Armstrong finite wheels: full-census to carry-face transfer

Let Q be any fixed positive integer. Compare uniform samples, up to value X, from (i) all two-digit Armstrong incidences (n,b) across all radices and (ii) only those with gcd(a,c)=1 for digits a,c, equivalently c=at+1 with a,t≥1. Normalize by the total of the respective population before filtering. For **any** marked event E modulo Q in (a,c) that requires n=a²+c² to be a unit modulo Q,

    Pr_full(E) → [∏_(p|Q) p/(p+1)] · Pr_carry, Haar(E),

where Pr_carry,Haar(E) uses uniform a,t modulo Q and c=1+at. The carry-chart incidence fraction itself tends to Pr_carry,Haar(E). This formula works for prime powers and for coupled tests across primes, and the same scalar applies to every set of shifts containing zero. Thus, when both orientations survive, their proportion ratio is identical in the two candidate populations, even though the unsieved distributions of radix exponents differ.

## Proof

Use the split u=gcd(a,c), v=gcd(a,c−1), a=uv and c≡0 mod u, c≡1 mod v, (u,v)=1. See the [logarithmic valuation simplex](https://github.com/eliottcassidy2000/abstract-structures/blob/393853f8f594724998123901d57e86b899be1943/abstract-concepts/armstrong-two-digit-crt-valuation-simplex.md). For each u,v the leading count is √X/(uv), with summed radial and rounding errors O(√X log X). For a fixed q and a prescribed c residue mod q, replace the count by the compatible residue-class weight for c in its progression mod uv: intersect the progressions mod uv and q, with main term equal to the window length divided by lcm(uv,q) if compatible and zero otherwise. The same error bound applies after summing the O(1) rounding errors for each residue.

Under coprime harmonic weighting 1/(uv), the finite local coordinates of (u,v) converge to independent pairs of Haar p-adic integers conditioned on not both being divisible by p. For clarity, with a fixed modulus M and fixed residues r,s, insert Σ_(d|u,v)μ(d) in the log-rectangle sum. The fixed-d harmonic mass in each coordinate has leading proportion gcd(d,M)/M if its residue is divisible by gcd(d,M), zero otherwise; multiply by 1/d². Dominated convergence holds, with domination depending only on M, and the resulting absolutely convergent series factors over primes. At p|M, it is just the local uniform residue-pair mass with simultaneous divisibility removed; at p∤M, it supplies (1−p⁻²). Passing from log rectangles to the triangle uses the same boundary-strip bound as the unmarked census. This proves the local product law, also conditional on any macroscopic log/radius subregion with positive limiting mass.

If p divides u then p divides a and c, hence p² divides n. The unit restriction therefore forces u to be a p-adic unit at all p|Q. Within the coprime pair law this has probability (1−1/p)/(1−1/p²)=p/(p+1). Conditional on u being a unit, v is unrestricted Haar and a=uv is Haar. Given a and e=v_p(a), the progression law for c is uniform on c≡1 mod p^e (reduce this to c≡1 mod p^min(e,k) for modulus p^k). That is precisely the law of 1+at for independent Haar t. The argument multiplies across p|Q and proves the comparison. The carry limit separately follows from the [carry wheel product law](https://github.com/eliottcassidy2000/math/blob/2cf44411449af958cff90f788c4e32eb4f07a43b/research/riemann-armstrong-carry-wheel-product-law.md), or harmonic summation in both variables.

## Twin orientation cannot be reversed by any larger fixed wheel containing 3

On the carry chart the plus/minus local ratio at 3 is 4/5; in the full census the individual fractions are 1/3 and 5/12, again ratio 4/5. At 2 the ratios are 1. At p≥5 the conic counts in the carry note give ratio 1 for p≡1 mod 4, ratio at most 1 for p≡7 mod 8, and ratio 1+2/(p²−p−1) for p≡3 mod 8. The last case starts at 11. Hence for any such wheel the global plus/minus ratio is at most

    (4/5) exp[3(1/121+1/88)] < 1.

Here 2/(p²−p−1) ≤ 3/p², and the sum of 1/p² over primes 3 mod 8 above 3 is at most the sum over the progression 11+8j, bounded by its first term plus the decreasing integral. This also gives a strictly biased limit for the ratio of finite-wheel factors as the sieve cutoff grows, since the residual orientation ratios differ from one by a summable O(p⁻²). It is not an asymptotic ratio for actual primes; the fixed-Q limit took X to infinity first.

## Three archive connections

- [March tournament codec](https://github.com/eliottcassidy2000/math/blob/d60aac1532e1557c88edaf49f6dcbb42a16d067f/05-knowledge/results/new_sequences_s327.out): a score retains a binomial-sized residual fiber. Here the local unit test retains a different exact fiber factor; changing populations requires renormalizing it, not merely carrying over the score.
- [July seven-translate arithmetic](https://github.com/eliottcassidy2000/math/blob/1c0dceecbd1b0710d040ac36fb305d4db0e5cc96/04-computation/lean/TournamentH7/TournamentH7/LRCSevenTranslate.lean): multiplication by a unit bijectively transports residue addresses. The step a=uv uses that same mechanism conditional on u being a unit; a nonunit changes the support.
- [September Collatz periodic deletion](https://github.com/eliottcassidy2000/math/blob/0018027344be54495adb86f6d08b3741d574384b/01-canon/theorems/THM-4485-periodic-edit-price-feedback-sets.md): a finite residue test prices a precisely modified system, not unmodified Collatz. Likewise this wheel prices a candidate population, not the Hardy–Littlewood signed deficit.

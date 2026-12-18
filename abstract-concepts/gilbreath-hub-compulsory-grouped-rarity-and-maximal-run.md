# Compulsory dilation plus all endpoints: rarity and an unconditional maximum

Combine [the optimized block-grouped sieve](./gilbreath-hub-block-grouped-prime-start-sieve.md), [Hardy's compulsory-divisor sieve](https://github.com/eliottcassidy2000/math/blob/106b31c691495c829938d4e36f3ee6f16d3f812c/research/hardy-gilbreath-compulsory-dilation-refines-actual-start-rarity.md), and [Weil's rate for the compulsory product](https://github.com/eliottcassidy2000/math/blob/c0446809c23abca05578602d5808747b2b9efdc0/research/weil-gilbreath-hub-sharp-exponential-dilation.md). Let F_r be the product of individually impermissive primes >13 at r returns. Then log F_r=(κ+o(1))r, κ=29.33976973604… . For actual starts bigger than the nonautomatic prime cutoff, F_r divides the dilation.

**Compulsory-product rate with optional endpoints.** Keep R=60060r, z=(log X)/4, λ=log(log z/log R), and the earlier optimized block function B(λ). Uniformly when c log log X≤r≤(log X)^α₀ for fixed c>0 and α₀<1, the count of starting primes below X for r full returns is
```
O(log X) + O(X exp(− max(log F_r, (r B(λ)+log F_r)/2) + o(r))).
```
If r=ceil(c L), L=log log X, the fraction of starting primes is therefore at most
```
exp[−90c L log L + 90c L log log L + (1 − (κ−log108)c/2)L + o(L)].
```
For r=floor((log X)^α), the exponent per return is at least max(κ,(κ+B(log(1/α)))/2). The transition occurs in the fully split regime, at α=exp(−(κ+log108)/180)=0.82777776… .

**Proof of the stronger error term.** Small primes x≤z contribute O(log X); all other dilations are multiples of F_r. Let Y=exp((rB+log F_r)/2) when rB≥log F_r. For d≤Y use Z=max(R,log Y) to split the removed prime reciprocals. The range R<p≤Z contributes O(log(log Z/log R)+1/log R) by Mertens, and p>Z dividing d contribute at most log Y/(Z log Z). Because log Y=O(r(1+λ)) and r≥c log log X, both errors are o(1). For each choice cell, losing those primes thus costs exp(o(r)) uniformly. Grouping the optional endpoints yields exp(−rB+o(r)) before the dilation sum; there are at most Y/F_r candidate dilations. Large dilations spend distinct first gaps of length at least Y, giving at most X/Y starts. If rB<log F_r, use the gap budget directly at F_r. For log-log depth the block group is fully split, B=180λ−log108, and λ=log L−log log L+o(1). Dividing by π(X) costs exp(L+o(L)).

**A maximum bound independent of the counting argument.** Every actual run of m full returns of the specified dilated shape below X satisfies
```
m ≤ (0.525/κ + o(1)) log X ≈ (0.017893801 + o(1)) log X.
```
Discard at most 1+ceil(π(180m+1)/180)=O(m/log m+1) initial complete returns until the first retained prime exceeds 180m+1. (If m is bounded the asymptotic assertion is immediate.) The same dilation d survives in the remaining r=(1−o(1))m returns. Every individually blocking prime at r has p≤180r+1, because there are only 180r+1 endpoints. If p does not divide d, a retained endpoint is zero mod p and is larger than p, a contradiction. Hence log d≥(κ+o(1))m. On the other hand every gap in the retained run is at least d, and [Baker–Harman–Pintz](https://doi.org/10.1112/plms/83.3.532) bounds any consecutive prime gap below X by O(X^0.525). Thus log d≤0.525 log X+O(1). The trim makes the argument valid even when the original starting prime is smaller than a compulsory sieve prime.

Both results apply only to this fixed dilated hub shape. The maximal bound is logarithmic in X, not logarithmic in log X, and neither resolves the leading Gilbreath entry.

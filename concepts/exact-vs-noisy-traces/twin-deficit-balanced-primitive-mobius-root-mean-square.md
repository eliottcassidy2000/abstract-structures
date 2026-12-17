# The twin triangle deficit from a signed mean square on balanced Möbius roots

This combines [Kaczynski's divisor switch](https://github.com/eliottcassidy2000/math/blob/795ad775e74b64bda13b8f2ffb7cdfef1b55d1ed/research/hardy-littlewood-twin-deficit-from-root-conditioned-chowla-level.md), [Euler's balanced root selection](https://github.com/eliottcassidy2000/abstract-structures/blob/d8b4c9a6205147b32d07a945d1a483298a3fe554/research/twin-chowla-criterion-balanced-named-root-factors.md), [Littlewood's signed mean square](https://github.com/eliottcassidy2000/math/blob/ec0887abdef72058dc8e290e0e176deb8cd48d4f/research/littlewood-hardy-littlewood-from-signed-root-mean-square.md) and [Hadamard's fixed log budget](https://github.com/eliottcassidy2000/math/blob/af1935a7a8427da12ba0196a4ded5bfb84a13006/research/hardy-littlewood-marked-chowla-single-log-budget.md). It uses a different Möbius correlation, so **no implication between these open hypotheses is asserted**.

Fix 37/38<θ<1 and κ>0 sufficiently small, and set U=X^(1/2+κ). For odd q define the signed cumulative count, with the sum over roots taken before any absolute value,
```
F_q(t) = Σ_(uv=q; u,v≤U; gcd(u,v)=1)
          Σ_(X<n≤t; n odd; u|n; v|n+2) μ(n/u) μ((n+2)/v).
```
Assume Dirichlet GRH and the following single prime-free estimate:
```
Σ_(q≤X^θ, q odd) q/X ∫_X^(2X) |F_q(t)|² dt = o(X²/log⁵ X).
```
Then the full Hardy–Littlewood twin asymptotic holds and so does its o(N²) unlabelled tournament triangle deficit. There are no per-root maxima, no endpoint maxima, and no moduli with a prime factor >U. The Möbius weights on the *quotients* carry the exact squarefree gates without an extra modulus enlargement or an extra lift count.

## Why these three restrictions can coexist

On odd n put P=n(n+2). The determinant selector is Λ₂(P)=2Λ(n)Λ(n+2), since the coprime odd factors exceed one and Λ₂=μ*log². The [all-aspect paired inverse bound](https://github.com/eliottcassidy2000/math/blob/554af7ca88a343aa1b0a099438553c9d9e0afefb/research/hardy-littlewood-inverse-paired-endpoint-frequency-gain.md) disposes of the divisor range d≤X^r in the existing determinant reduction for r<39/38, with fixed slack. Select r with 2−r<θ. Precisely, for any fixed smooth ψ compactly supported in (1,2), the [small-product main term and zero-mode calculation](https://github.com/eliottcassidy2000/math/blob/188ae399d082f1ea714e0ff162d9076e9eff38cf/research/hardy-littlewood-deficit-modular-inverse-discrepancy.md), with uniform cutoff partial summation as in the paired bound, leave only the tail weighted by ψ(n/X)η(d/X^r), where η is smooth, zero on [0,1], and one on [2,∞). The entire transition band is in the cleared range with slack. Here d=ab, with a|n,b|n+2 and signed weight μ(a)μ(b)log²(P/d).

Write n=a u,n+2=b v. The important step is to impose u,v≤U as a **fixed rectangle in complement coordinates**, rather than cut a and b at a threshold that becomes different for every root. Removing u>U costs o(X): it implies a≤2X/U, and for every fixed a the inequality is exactly the lower endpoint n>aU. Apply the GRH thin-shore proof to the resulting interval. Its dyadic block and class estimate is uniform in the two endpoints, since for fixed a the count is the difference of two floors with the same phase, and the relevant inverse classes are still in the same O(X/L+1) grid arc for ab≥X. Product cutoffs stay available, so partial summation restores η. The same proof applies to v>U with n>bU−2 for fixed b. The two discarded sets are disjoint on the tail for large X: uv=P/d≪X^(2−r)<U². The exact cutoff U is not varied during the integration.

Now q=uv. The remaining weight
```
log²(q) ψ(n/X) η(P/(q X^r))
```
is identical on every eligible root of q: there is no root-dependent endpoint. Also q≪X^(2−r)<X^θ. On a root progression let a=n/u and b=(n+2)/v. In the parameter stepping n by uv, the affine forms have slopes v,u and determinant v b₀−u a₀=2, and the allowed parameter is one parity class. Equivalently step n by 2uv, using odd representatives for a₀,b₀: the slopes are 2v,2u and the determinant is 4. Both forms are primitive since any common divisor of slope and constant term divides 4 while the constant term is odd. This is an ordinary two-point Möbius correlation with moving, primitive affine forms, not a new squarefree conjecture.

Put w_q(t)=ψ(t/X)η(t(t+2)/(q X^r)). It vanishes at both endpoints and has derivative O_ψ(1/X) uniformly in q. After summing the roots, integrate by parts. Cauchy–Schwarz in time and then q bounds the tail by
```
≪_ψ [Σ_(q≤X^θ) log⁴(q)/q]^(1/2)
     [Σ_(q≤X^θ,q odd) (q/X) ∫ |F_q(t)|² dt]^(1/2)
 = O_ψ(log^(5/2) X) · o(X/log^(5/2) X) = o(X).
```
There is exactly one weight per modulus. Weak convergence for Λ(n)Λ(n+2) against all ψ, after rescaling, gives the sharp unweighted dyadic mass by positivity and smooth sandwiches; prime powers cost O(√X log²X) and partial summation removes the logarithms. The [triangle tower identity](https://github.com/eliottcassidy2000/math/blob/1e2e3bf3b7b3b9ea83ad8c81896149a23b87e1da/research/dirichlet-grh-unlabelled-optimal-triangle-defect-tower.md) then yields o(N²). The stated mean square remains open. The actual gain is that cancellation **between** named roots is allowed while still omitting the ineligible ones.

## Archive reads and a Gilbreath stress test

- [Witt carry hiding three-mark inertia](https://github.com/eliottcassidy2000/math/blob/58401fd3487f710bd8e635e3171cadf107af091f/05-knowledge/results/heraclitus_witt_projective_three_mark_inertia_20261210.md): unchanged lower-order records do not recover an integral carry. Here replacing quotient Möbius by a bare Liouville sign would forget exactly the squarefree gate.
- [Pell branch and reciprocal clocks](https://github.com/eliottcassidy2000/math/blob/b9a2cbf69815f0252ebb19bd2aa5111b2bd55d67/05-knowledge/results/unit_path_ring_kuratowski_pythagorean_yang_mills_20261018.md): choosing a marked chart retains a fixed quadratic invariant. Here both charts retain the determinant, but skipping the wrong parity class changes the marked determinant from four to two.
- [Simplicial Rédei endpoint-arc flip](https://github.com/eliottcassidy2000/math/blob/abdb9d8da7ddb806130a31663fd4f6b5d40ffc68/01-canon/theorems/THM-220-simplicial-redei.md): the endpoint flip changes the cycle observable while almost all arcs agree. In the Gilbreath tape the paired endpoint operation is instead an exact gap swap; it changes wall behavior while many ordered arithmetic marks agree.

Specifically swap the actual gaps 113→127 (14) and 16141→16183 (42). This preserves the *whole* gap histogram, every ordered occurrence/value of gaps ≤12 (including every ranked twin gap), and each label mod 28. The first wall break is delayed until edited label 177 (unmodified label 149), where the leading value is 3. The affected labels before that break are 155,159,165,167,177 with wall values 1,1,1,1,3. A second example swaps 523→541 (18) and 492113→492227 (114), preserves every ordered gap ≤16 and labels mod 12, and breaks at 637 with leading value 7. These are edited tapes of verified consecutive primes, **not** counterexamples on actual primes. Even perfect Hardy–Littlewood twin information leaves this gap-order obstruction in the reduced model.

Replay (exact prime sieve and left differences):
```js
const P=[],L=492227,S=new Uint8Array(L+1);
for(let p=2;p<=L;p++)if(!S[p]){P.push(p);if(p*p<=L)for(let j=p*p;j<=L;j+=p)S[j]=1;}
function check(p,g,q,h,limit,mod,label,wall){
 const i=P.indexOf(p),j=P.indexOf(q),d=h-g;
 if(i<0||j<i||P[i+1]-p!==g||P[j+1]-q!==h||g<=limit||h<=limit||d%mod)throw Error('marks');
 const B=[];
 for(let k=0;k<P.length;k++){
  let x=P[k]+(i<k&&k<=j?d:0), orig=x;
  for(let m=0;m<k;m++){const y=B[m];B[m]=x;x=Math.abs(x-y);} B[k]=x;
  if(k&&x!==1){if(orig!==label||x!==wall)throw Error('first hit');return;}
 }
 throw Error('no hit');
}
check(113,14,16141,42,12,28,177,3);
check(523,18,492113,114,16,12,637,7);
```

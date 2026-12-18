# Exact prime-power return lengths for the periodic Dirichlet line

The [mixed-precision gcd test](https://github.com/eliottcassidy2000/math/blob/cc337e9a9e1ccf430e4e296a58d1476415f69ff4/research/tournament-clock-integral-mixed-phase-weighted-return-ideal.md) compresses marks at each precision. At a **fixed integral spectral parameter**, the synthetic checks can also be priced exactly: there is one trace-dependent initial jump, then every supplied prime factor in the spacing buys exactly one more digit. The underlying Lucas valuation law is classical; compare [Sanna, The p-adic valuation of Lucas sequences](https://fq.math.ca/Papers1/54-2/Sanna02242016.pdf). Here is a direct determinant-one version including the finite-order cases, and its application to the mixed mark bank.

Let ℓ be a prime and M∈SL₂(Z_ℓ) the period transfer in a basis where the marked Dirichlet line is spanned by (1,0). Put b=M₂₁, s=v_ℓ(b), t=tr M, and define F₀=0, F₁=1, F_(n+1)=t F_n−F_(n−1). Let r be the first positive index with ℓ dividing F_r, and e=v_ℓ(F_r). Use infinity for exact zeros. Then
```
v_ℓ((M^n)₂₁) = s                         if r does not divide n,
                 s + e + v_ℓ(n/r)         otherwise.
```
If b=0 the line is fixed exactly. In particular for requested precision k≤s every gap works. For k>s and finite e the admissible period spacings are precisely the multiples of
```
r · ℓ^max(0,k−s−e).
```
If e is infinite, the divisor is just r. The trace t and its r,e are independent of the marked phase; only s needs a new phase computation. Add this to the precision-by-precision anchor test. The law does not purport to determine λ itself.

## Proof

Cayley–Hamilton gives (M^n)₂₁=b F_n. With C=[[t,−1],[1,0]], F_n=(C^n)₂₁ and C^n=F_n C−F_(n−1) I. Hence F_n≡0 modulo ℓ just when C^n is scalar. The index r is the order of its class in PGL₂(F_ℓ): it divides ℓ−1 for distinct split eigenvalues and ℓ+1 for distinct nonsplit ones (take the eigenvalue ratio), and it equals ℓ for the repeated-root non-scalar companion.

Write C^r=aI+F_r C with a a unit. In the binomial expansion of its kth power, the lower-left j=1 term has valuation e+v_ℓ(k). For j≥2 the term has valuation at least j e+v_ℓ(k)−v_ℓ(j), by j·binom(k,j)=k·binom(k−1,j−1). This is strictly larger when ℓ is odd or e≥2. Exact F_r=0 simply makes the power scalar. This proves the law except potentially at ℓ=2,e=1.

At ℓ=2 and odd t, r=3 and F₃=t²−1 is divisible by 8 or is zero. At even t, r=2 and F₂=t; F₄=t(t²−2) has valuation e+1 if t is nonzero. For odd k applied to C^r the j≥2 terms are already divisible by 2^(2e), strictly deeper than the first. For even k, apply the e≥2 argument instead to C^(2r), with starting valuation e+1. This yields e+v₂(k), even in the e=1 case. Nothing here requires distinct eigenvalues over the residue field.

## What is lost by reading only the residue class

At ℓ=2, trace 3 and trace 7 both give r=3 and the same trace modulo 2, but their first zero valuations are 3 and 4. With b a unit, precision 4 forces a multiple of **6** periods at trace 3 and only a multiple of **3** at trace 7. This is distinct from an exact real pole, and from the existence of a modular parameter solving several anchor tests.

## Replay and archive links

Exhaustive integer Lucas check at traces −18 through 18, eleven primes, and indices 1 through 240 (97,680 valuations, including exact zeros):
```js
function v(n,p){if(n===0n)return Infinity;let s=0;while(n%p===0n){n/=p;s++;}return s}
for(let t=-18n;t<=18n;t++)for(let p of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n]){
 let F=[0n,1n];for(let i=2;i<=240;i++)F.push(t*F[i-1]-F[i-2]);
 const r=F.findIndex((x,j)=>j>0&&x%p===0n);
 if(r<1||r>Number(p+1n))throw [t,p,r];
 for(let n=1;n<=240;n++){
  const z=n%r?0:v(F[r],p)+v(BigInt(n/r),p);
  if(v(F[n],p)!==z)throw [t,p,n,z,v(F[n],p)];
 }
}
```

- [Two-node Hasse precision](https://github.com/eliottcassidy2000/math/blob/7aa03f85115391784efa9bad6176334c3875f3c3/research/ramanujan_project11_two_node_hasse_precision_smith.md) separates rank from precision. Here the first return modulo ℓ is the rank-like datum, and e measures the suppressed digits.
- [Balanced even Mersenne packing windows](https://github.com/eliottcassidy2000/abstract-structures/blob/e1e0d3c782f635cb9869b9c137a01cb7654b7cbe/concepts/local-update-global-read/even-mersenne-perfect-packings-balanced-windows.md) use exact dyadic shifts to keep all layers rather than a coarse periodic label; at the prime 2 a separate doubling calculation is likewise necessary.
- [Graceful square-palette repair](https://github.com/eliottcassidy2000/abstract-structures/blob/c94986d779b4e748149d82f4ba518b9077bf008f/concepts/square-sum-endpoints/one-exchange-palette-repair.md) preserves the actual endpoints of a same-color exchange. In this clock two phases can share the trace color while giving different b, which changes their entire initial precision plateau.

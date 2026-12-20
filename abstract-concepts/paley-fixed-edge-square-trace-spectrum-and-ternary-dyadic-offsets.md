# Square edge-trace spectrum and decimated dyadic windows

## Paley/elliptic: removing both anchor columns creates a new exceptional prime

In the [completed fixed-edge trace table](https://github.com/eliottcassidy2000/math/blob/f1b00549b222d8f3868ea52d2bfcae57858af12e/research/erdos-paley-elliptic-fixed-edge-trace-spectrum.md), restrict both row and column vertices to U=F_q minus the two anchors. Keep the tournament-prescribed diagonal. For odd prime power q≡3 mod 4, q≥7, the resulting symmetric square matrix S has this **signed** spectrum:

| Eigenvalue | Multiplicity |
|---|---:|
| 0 | 1 |
| 3 | 1 |
| +sqrt(2q+3), −sqrt(2q+3) | 1 each |
| +q | (q−7)/2 |
| −q | (q−5)/2 |

In particular each principal cofactor at c has absolute value (2q+3) q^(q−7) η(c)^2, where η is the marked tournament dependency in the original note. Away from the field characteristic, the square table has rank q−3 except at primes dividing 2q+3, where it has rank q−4. This is different from the [rectangular modular-rank result](https://github.com/eliottcassidy2000/math/blob/91f7b7f8d273a8babe6b5c81850ba19d85328c22/research/gauss-paley-elliptic-completed-trace-characteristic-rank.md). For example at q=7 the square table has rank 3 modulo 17 rather than 4. The theorem concerns centered point counts for local quartics and their one collision diagonal, not ranks of global elliptic curves or BSD.

### Proof

Use the original notation Q=A A^T=qI−BB^T, D=diag(f), f=h_a h_b entrywise, with B=[u,v,w]=[1,−s h_a,s h_b]. Then S=A^T D A and has the characteristic polynomial of DQ by the square AB/BA identity. The four-dimensional span W of u,v,w,f is D-stable: D exchanges u,f and sends v,w to −w,−v. It is four-dimensional over the reals because B^T B=(q−3)I+J and the component of f orthogonal to im B has norm² q−2−3/q>0. Also Qb=3b−(u+v+w) for b=u,v,w, and Qf=qf+u+v+w. Thus DQ acts by 3 on v−w. On u,g=v+w,f its matrix in that order is

```
 0   0   q
 1  −1  −1
 2  −2   1
```

with characteristic polynomial X(X²−(2q+3)). On W-perp, Q=qI. D has positive and negative multiplicities (q−3)/2 and (q−1)/2 on the full space, since sum f=−1. On W it has two of each, leaving the indicated ±q multiplicities outside. Taking the product of nonzero eigenvalues and using ||η||²=3q proves the cofactor formula. In particular, some η coordinate is ±1 (otherwise ||η||²=9(q−2), impossible for q≥7), so the cofactor gcd is exactly (2q+3)q^(q−7).

For a prime ℓ distinct from the field characteristic with ℓ not dividing 2q+3, a principal cofactor is a unit. For ℓ dividing 2q+3 and not the field characteristic, 3q is a unit. Over that field ker Q is exactly the line η: Qx=0 implies x=B B^T x/q and (3I−J)B^Tx=0, a one-dimensional condition. Consequently A has rank q−3 and maps onto η-perp. The form D restricted to η-perp has a one-dimensional radical, since its orthogonal-for-D complement is the line Dη and η^T Dη=−2q−3 vanishes. Pulling back by A gives rank q−4. The Smith invariant of the square table at each such prime is concentrated in one nonzero factor with valuation v_ℓ(2q+3), by the cofactor gcd. This does not replace the odd-cycle reconstruction of individual missing entries.

## Gilbreath synthetic tail: a whole family of dyadic offsets

Keep the [iid even-cone model](https://github.com/eliottcassidy2000/math/blob/4fda0b975736e8242504caa19b55a132e4cf5cf1/research/erdos-gilbreath-ternary-high-bit-dyadic-extinction-law.md): p is the chance of an odd cell, z=1−p, and α=(1−r)^2+r^2 for upper-bit bias r on even cells. Let P=2^k tend to infinity, fix g=2^h, and use depth t=P−g. For a single even run of length t+j, its limiting all-cold probability is

```
A_g(j) = 2^(−min(g,j)) α^(max(0,j−g)).
```

Indeed the binary stencil is I+X^g+...+X^(P−g). It gives g disjoint residue channels. In each active channel one has the earlier P/g-length sliding parity windows; with j_c outputs, the finite cold probability is [α^(j_c−1)+(1−2r)^(P/g)]/2 whenever j_c≤P/g. Since the channels are disjoint, multiply these factors. For fixed j the total number of channels is min(g,j) and the sum of their excess lengths is max(0,j−g), proving the claim.

When n z^(t+1)→λ, the limiting extinction probability is exp(−p λ C_g) with

```
C_g=1−p [Σ_{j=1}^{g−1} z^(j−1) 2^(−j) + z^(g−1) 2^(−g)/(1−zα)].
```

The independent-complete-run argument of the linked note applies unchanged, since the j summation is geometrically dominated. Comparing formulas even for the formal consecutive values of g gives C_(g+1)−C_g=p(z/2)^g(α−1/2)/(1−zα), so the actual dyadic-offset family strictly increases for biased upper bits and approaches 1/(2−z), the fair-bit constant. This limit does not assume randomness on prime gaps.

## Three archive connections

- [Fractional odd-cycle height](https://github.com/eliottcassidy2000/math/blob/c816d3b8851de02c49981e61d3c602486d6939c7/research/absolute-shtuka-fractional-layer-odd-cycle-height-optimizer.md): it preserves the symmetric edge and its two incidence marks; the companion trace-recovery problem uses exactly those two endpoint equations. Our signed spectrum additionally distinguishes rectangle rank from the square compression.
- [Chan–Pak exact repair windows](https://github.com/eliottcassidy2000/math/blob/c816d3b8851de02c49981e61d3c602486d6939c7/05-knowledge/results/chanpak_qrh_residual_20261115/QRH_TRANSFER.md): the binary offset action preserves named residue registers rather than only a scalar average. The dyadic stencil above likewise splits its channels by an actual residue address, which is what makes the product exact.
- [Finite branch-graph ramification audit](https://github.com/eliottcassidy2000/math/blob/c816d3b8851de02c49981e61d3c602486d6939c7/01-canon/theorems/THM-4063-finite-graph-period-connection-and-ramification-no-go.md): retaining an ambient cokernel hypothesis matters. Here deleting a genuine pair of columns creates extra local torsion, explicitly at primes dividing 2q+3; full-table rank alone cannot certify the square model.

## Exact spectral replay

```js
console.log((()=>{
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0n)));
const shift=(A,k)=>A.map((r,i)=>r.map((v,j)=>i===j?v+k:v));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0n);
let checks=0;
for(const q of [7,11,19,23,31,43])for(const [a,b] of [[0,1],[1,0],[2,q-1]]){
 const f=Array(q).fill(-1n);f[0]=0n;for(let i=1;i<q;i++)f[i*i%q]=1n;
 const H=(x,y)=>f[(x-y+q)%q], U=Array.from({length:q},(_,i)=>i).filter(i=>i!==a&&i!==b),Q=BigInt(q), T=2n*Q+3n;
 const S=U.map(c=>U.map(d=>U.reduce((s,x)=>s+H(x,c)*H(x,a)*H(x,b)*H(x,d),0n))), S2=mul(S,S);
 let P=mul(mul(mul(S,shift(S,-3n)),shift(S2,-T)),shift(S2,-Q*Q));if(P.some(r=>r.some(Boolean)))throw Error("poly");
 let R=S;for(let k=1;k<=5;k++){
  const E=3n**BigInt(k)+BigInt((q-7)/2)*Q**BigInt(k)+BigInt((q-5)/2)*(-Q)**BigInt(k)+(k%2?0n:2n*T**BigInt(k/2));
  if(tr(R)!==E)throw Error("moments");
  if(k<5)R=mul(R,S);
 }
 ++checks;
}
return checks;
})());
```

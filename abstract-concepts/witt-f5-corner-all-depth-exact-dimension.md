# Exact F5 Witt corner dimension at every cutoff exponent

Let N=5^a with a≥2. Among arbitrary quotients of F5[x,y]/(x^N,y^N) retaining x^(N−5)y^(N−5), the optimal dimension is (N−4)^2−s(a), where

| condition | saving s(a) |
|---|---:|
| gcd(a,840)>1 | 9 |
| a≡1 mod 840 | 0 |
| gcd(a,840)=1 and a≠1 mod 840 | 4 |

The [attainment theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/35c32ff4be0d36d500313b5f417dc4a4c6c76f14/sources/hardy-witt-corner-f5-exact-prime-field-descent.md) supplies the first line and excludes any linear relation for all coprime exponents. The [Frobenius-jet lock](https://github.com/eliottcassidy2000/abstract-structures/blob/d055e36a125e7bfbdb4d516fc09811b6fe96ef00/abstract-concepts/witt-corner-prime-field-no-compression-frobenius-residue.md) supplies the second. The new part is a degree-two witness at every remaining coprime exponent, extending [the earlier single progression modulo 8](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e3105d90fcf2987de86e0adf519cf147c0f6855d/sources/witt-odd-depth-prime-field-corner-galois-gap.md).

## Why a finite check proves the infinite family

The [syzygy layer count](https://github.com/eliottcassidy2000/math/blob/779cd0f1f50f55588a6a4d7b43c513cf5b22ee0d/research/witt-two-coordinate-corner-sharp-syzygy-bound.md) gives a saving of (4−s)^2 when the earliest relation has degree s≤3. It applies to each homogeneous marked octic g with nonzero middle coefficient; inhomogeneous lower-degree possibilities cannot beat its lower bounds by the leading-monomial estimate. For every residue in the third row choose one certificate (period L, residue b, monic octic g, two polynomials A,B of degree at most two). With T the class of t in F5[t]/g, the checks are T^(5^(L+2))=T^(5^2) and A(T)T^(5^b)+B(T)=0, with b replaced by its first representative ≥2 if needed. Applying fifth powers propagates the period to all a≥2. The relation homogenizes to degree N+2, so it gives the required degree-two relation at every eligible exponent. The table covers 191 coprime residues; residue 1 is the sole exception. No search or gigantic cutoff matrix is required to verify it.

```js
// [period, residue, octic in ascending coefficients, A, B]
const certificates=[
  [5,4,[0,3,0,3,2,1,4,4,1],[1,2,1],[0,2,4]],
  [6,5,[3,4,0,4,1,2,2,3,1],[2,0,1],[0,1,1]],
  [7,2,[1,4,2,0,2,3,3,0,1],[1,3,1],[3,0,0]],
  [7,3,[3,3,3,2,3,1,1,1,1],[1,4,1],[4,1,2]],
  [7,4,[3,1,2,2,1,1,4,0,1],[2,4,1],[1,3,4]],
  [7,5,[0,1,4,0,3,2,4,3,1],[3,4,1],[0,2,0]],
  [7,6,[4,0,1,3,1,1,3,2,1],[1,3,1],[1,1,1]],
  [8,3,[3,4,3,1,1,0,0,1,1],[4,3,1],[3,3,0]],
  [8,5,[1,1,0,0,1,1,2,2,1],[1,2,1],[1,2,3]],
  [8,7,[2,2,3,3,4,1,3,4,1],[4,2,1],[3,2,0]],
  [10,3,[0,1,0,2,3,4,2,3,1],[4,3,1],[0,2,1]],
  [10,7,[3,2,1,2,3,0,4,1,1],[1,3,1],[3,1,2]]
];
const mod=x=>(x%5+5)%5, unit=i=>Array.from({length:8},(_,j)=>+(i===j));
for (const [L,b,g,A,B] of certificates) {
  if (!g[4] || g[8]!==1 || !A.some(Boolean) || 840%L) throw Error("shape");
  function mul(x,y) {
    const z=Array(15).fill(0);
    for(let i=0;i<8;i++) for(let j=0;j<8;j++) z[i+j]+=x[i]*y[j];
    for(let k=14;k>=8;k--) {
      const v=mod(z[k]);
      for(let j=0;j<8;j++) z[k-8+j]-=v*g[j];
    }
    return z.slice(0,8).map(mod);
  }
  const F=[unit(1)];
  for(let i=1;i<=2+L;i++) {
    const x=F.at(-1), y=mul(x,x);
    F.push(mul(mul(y,y),x));
  }
  if(String(F[2+L])!==String(F[2])) throw Error("period");
  if(mul(A.concat([0,0,0,0,0]), F[b<2?b+L:b])
    .some((x,i)=>mod(x+(B[i]??0)))) throw Error("relation");
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const uncovered=Array.from({length:840},(_,a)=>a)
  .filter(a=>gcd(a,840)===1&&!certificates.some(([L,b])=>a%L===b));
if(String(uncovered)!=="1") throw Error("coverage");
```

Three archive lenses: [CM half-period twins](https://github.com/eliottcassidy2000/math/blob/524379c0edc99b1b49789151efeb1ed10d3931db/05-knowledge/results/halfperiod_twin_classes_cm_log_law_20261018.md) separate residue agreement from a global sequence identity; [Kaprekar exponent permutations](https://github.com/eliottcassidy2000/math/blob/45aa79d996c5eeeb8a6b0a246a8a1042256b0efb/05-knowledge/results/kaprekar_geometry_s116n.out) make the residue ordering a real observable rather than mere factor inventory; [Berggren observer lag](https://github.com/eliottcassidy2000/math/blob/a9b1c7410825222bc9d22d3e474d0416e174132b/research/berggren-pythagorean-moore-observer-lag.md) separates a motion in the hidden coordinates from the first visible projected change. Here the cutoff exponents select one of three storage costs. This is for the corner only and does not construct a cross-prime frame or a Lean witness.

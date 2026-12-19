# Odd-prime Pascal panels: exact upper-box erasure distance

The [binary shared-tape erasure law](https://github.com/eliottcassidy2000/math/blob/db0d4b4f30fd357d84df82c4d4af02de35748225/research/rule90-pascal-wing-panel-erasure-distance-upward-shadows.md) extends to every prime p. Use m digits in {0,…,p−1}, a single Fₚ-valued tape v, and measure

    y_d = Σ_a [Π_i binom(d_i,a_i)] v_a    in Fₚ.

Erase any row-label set E. Among r-dimensional subspaces of invisible tapes, the smallest union of physical supports is exactly

    min_{a₁,…,aᵣ distinct in E} |↑a₁ ∪ … ∪ ↑aᵣ|,

where ↑a is the digitwise upper box {d : d_i≥a_i for all i}. In particular the single-change distance is min_{a∈E} Π_i (p−a_i). This is a statement about a shared linear Pascal tape, not actual odd-prime divisibility in the integer Gilbreath triangle or the bits of the Rule 30 orbit.

## Why the signed inverse has the same support

On one digit the Pascal matrix has inverse entries (−1)^(d−a) binom(d,a), by the ordinary binomial inversion identity. On m digits take the tensor product. The sign factors into a nonzero row scale (−1)^Σ d_i and a nonzero column scale (−1)^Σ a_i, neither affecting possible support unions. After these scalings the invisible subspace is the evaluation code of the Newton polynomials

    N_a(X)=Π_i binom(X_i,a_i),  a∈E,

on Fₚ^m. The indexing uses the usual integer representatives of field elements. Each polynomial N_a is nonzero at exactly ↑a, since the factorials of digits less than p are nonzero mod p. Taking r such polynomials gives the upper bound.

For the lower bound use graded lexicographic order and an echelon basis of the candidate polynomial space in the Newton basis, with distinct leading digit vectors a_j∈E. Each Newton polynomial has leading monomial X^a with nonzero coefficient and all remaining terms lower. For each b≥a_j digitwise multiply the corresponding basis element by X^(b−a_j), then reduce by X_i^p=X_i. The leading term is X^b, already below p in every digit; other terms start lower by multiplicativity and reduction only decreases degree. All product evaluations still vanish outside the original support union U. For each distinct b in the union of boxes this gives one independent function supported on U, so the box union has size at most |U|. The degrees below p ensure that identification of reduced polynomials with functions is injective.

For p=3,m=2 and erased rows (2,0),(1,1),(0,2), the generalized distances are **3,5,6**. This differs from a model that simply substitutes p for 2 in a bit-count exponent: the individual digit values and their order govern the box. This gives a precise odd-prime counterpart to the binary shared-address calculations, without equating reduction of an absolute value with a signed difference.

```js
const E=[[2,0],[1,1],[0,2]],P=3;
const C=(x,a)=>a===0?1:a===1?x:x===2?1:0;
const points=Array.from({length:9},(_,i)=>[i%3,Math.floor(i/3)]);
const mask=c=>points.reduce((r,x,i)=>r|((c.reduce((s,z,j)=>s+z*C(x[0],E[j][0])*C(x[1],E[j][1]),0)%P!==0)<<i),0);
const words=Array.from({length:27},(_,i)=>[i%3,Math.floor(i/3)%3,Math.floor(i/9)]);
const wt=x=>x.toString(2).replace(/0/g,"").length;
let g=[10,10,10];
for(const a of words.slice(1)){
 g[0]=Math.min(g[0],wt(mask(a)));
 for(const b of words.slice(1)){
  if(a.every((x,j)=>x===b[j])||a.every((x,j)=>(2*x)%3===b[j]))continue;
  g[1]=Math.min(g[1],wt(mask(a)|mask(b)));
  for(const c of words.slice(1)){
   const det=a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
   if(det%3)g[2]=Math.min(g[2],wt(mask(a)|mask(b)|mask(c)));
  }
 }
}
if(g.join()!=="3,5,6")throw Error(g);
```

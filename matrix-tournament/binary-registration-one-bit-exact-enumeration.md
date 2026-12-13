# Exact count of full binary registrations with zero or one lost bit

The [one-bit classification](https://github.com/eliottcassidy2000/abstract-structures/blob/5797c0522f6b9f8cf1b3d18846e8186e58535a0a/matrix-tournament/binary-registration-exact-one-bit-loss.md) leaves two geometric families. Here are their exact counts at every address size. These are full-bank registrations; the [partial-panel exact count](https://github.com/eliottcassidy2000/math/commit/c423419b9125f1afb4f96629138f2876b159bf61) is a different problem.

| Address bits | Affine / zero loss | Nonlinear with one affine split | Nonlinear with only three-form structure |
|---:|---:|---:|---:|
| 1 | 2 | 0 | 0 |
| 2 | 24 | 0 | 0 |
| 3 | 1,344 | 28,224 | 10,752 |
| 4 | 322,560 | 740,275,200 | 580,608,000 |
| 5 | 319,979,520 | 199,270,125,895,680 | 67,054,908,211,200 |
| 6 | 1,290,157,424,640 | 812,721,880,321,417,543,680 | 23,195,430,699,820,646,400 |
| 7 | 20,972,799,094,947,840 | 53,693,636,895,250,444,959,099,125,760 | 27,884,188,899,070,764,719,800,320 |

At 64 addresses, exactly **835,917,312,311,395,614,720** permutations lose at most one bit out of 64!, a proportion about 6.59×10^−69. For a random permutation restricted to that rare set, the one-control-bit family eventually dominates; the three-form-only family's logarithmic size is n²+7n+O(1), against 2n²+O(1) for the one-control family.

## Exact common-control count

Let G_m be |GL(m,2)|, A_m=2^m G_m, and set m=n−1, N=2^n. A control split is a named nonzero input form u. The images of its two affine halves are parallel affine hyperplanes, so there is a unique nonzero output form v defining that split. For a fixed (u,v), select whether the halves preserve or swap (two choices) and choose the two affine bijections independently (A_m² choices). Thus the incidence count is I=2(N−1)² A_m².

An affine permutation is counted N−1 times. A nonzero one-dimensional polar space has one support plane, so it has exactly three input controls (the three nonzero vectors in that plane). Larger common-control polar spaces have exactly one control. To count the rank-one incidence, fix coordinates in the halves. If the two linear parts are L and L′, the dimension of the polar space is rank(L−L′). For fixed invertible L, every rank-one change is uniquely xy^T with x and y nonzero; L+xy^T is invertible exactly when y^T L^−1 x=0. This gives
```
I1 = 2(N−1)^2 · 2^(2m) · G_m · (2^m−1)(2^(m−1)−1).
```
The second column of nonlinear counts is I−(N−1)A_n−2I1/3. Dimension one is handled directly.

## Exact three-form-only count

In this case the three-dimensional covector space D is unique: it is the span of all supports of the polar space ∧²D. Let W be its common input kernel, of dimension z=n−3. The restriction of the linear part to W must be injective (every fiber map of F has the same linear part on W); write Z for its image. Choose D and Z in [n choose 3]_2² ways, then the isomorphism W→Z in G_z ways. Choose coordinates for the two quotients once for each such choice; this is a convention, not another factor.

Modulo Z the map is a permutation on three bits. Let r be its polar dimension, and write c_r for the small census (1344, 9408, 18816, 10752) from the prior replay. A lift has four affine coefficient slots free in Z, giving 2^(4z) choices. The lift of the three quadratic coefficient slots is a linear map from a three-dimensional coefficient space to Z. To restore full polar dimension three, this lift must be injective on the (3−r)-dimensional kernel of the quotient quadratic coefficient map. The injection has ∏_{i=0}^{2−r}(2^z−2^i) choices and extends in 2^(zr) ways. This gives the exact formula
```
[n choose 3]_2^2 · G_z · 2^(4z) ·
  sum_(r=0)^3 c_r · 2^(zr) · prod_(i=0)^(2-r)(2^z−2^i).
```
Every such lift really is a permutation: the quotient is bijective, and each fiber maps bijectively onto its assigned output fiber. Conversely every genuine three-form case yields exactly this data. Finally the Gaussian factors have logarithm 6z+O(1) in total, G_z contributes z²+O(1), and the lift contributes 7z+O(1), giving z²+13z+O(1)=n²+7n+O(1).

## Replay (Node.js)

```js
const pow=i=>1n<<BigInt(i);
const prod=(m,f)=>Array.from({length:m},(_,i)=>f(i)).reduce((a,b)=>a*b,1n);
const GL=n=>prod(n,i=>pow(n)-pow(i));
const gauss=(n,k)=>prod(k,i=>pow(n)-pow(i))/GL(k);
function solve(n){
 if(n===1)return [2n,0n,0n];
 const m=n-1,A=pow(n)*GL(n),I=(pow(n)-1n)**2n*2n*(pow(m)*GL(m))**2n;
 const I1=(pow(n)-1n)**2n*2n*pow(2*m)*GL(m)*(pow(m)-1n)*(pow(m-1)-1n);
 if(I1%3n)throw Error("rank-1 incidence");
 let beta=0n;
 if(n>=3){const z=n-3;beta=gauss(n,3)**2n*GL(z)*pow(4*z)*
   [1344n,9408n,18816n,10752n].reduce((s,c,r)=>s+c*pow(z*r)*prod(3-r,i=>pow(z)-pow(i)),0n);}
 return [A,I-(pow(n)-1n)*A-2n*I1/3n,beta];
}
const got=Array.from({length:7},(_,i)=>solve(i+1).map(String));
if(got[2].join()!=="1344,28224,10752"||
   got[5].reduce((s,x)=>s+BigInt(x),0n)!==835917312311395614720n)throw Error("census");
console.log(got);
```

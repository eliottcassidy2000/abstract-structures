# Staircase growth has a stable alternating form but not stable power sums

**Scope.** These are exact geometry, alternating-form and consecutive-arithmetic results. The nonconsecutive exponent family remains a separate question.

## 1. The two growth operations add the same cells in different places

Write D_d={(x,y): x,y≥0, x+y<d}. In D_(d+2), the new cells of the two-leg growth are the complement of (1,1)+D_d. The other growth uses D_(d+2) minus the unshifted D_d. In barycentric coordinates x+y+z=d+1 these two additions are, respectively, x=0 or y=0, and z=0 or z=1. There is an explicit piecewise bijection:
```
(0,y,z) ↦ (z,y,0);
(x,0,z) with x≥1 ↦ (x−1,z,1);
(x,y,z) with x,y≥1 ↦ (x−1,y−1,z+2).
```
The two added layers have d+2 and d+1 cells. This is not a single affine motion (for d≥1 the convex hulls of the added cell centers are a triangle and a quadrilateral). It makes no claim that marked paths, adjacencies or power weights are preserved. Under the marked spine codec, adding two vertices produces two fans plus their seam edge, a total of 2d+3 new free cells when the old staircase has width d.

## 2. Odd regular tournaments and odd-length subdivisions share one exact stabilization

Consider the integer skew adjacency B of a regular tournament on odd N vertices. Its kernel over Q is exactly Q·1: any even principal deletion is invertible mod 2, where its matrix is I+J_allones and its size is even. In an odd-to-odd regular extension by two vertices, the fans towards the old ports must be opposite, say u and −u. If the arc between the new tips has sign s, regularity gives 1ᵗu=s=±1. Each choice of s has binomial(N,(N+1)/2) completions. An even tournament cannot itself be regular; deleting one vertex of an odd regular tournament gives near-regular scores and the deficits uniquely reconstruct the marked vertex.

Here is the exact invariant. Let C be any principal deletion of B. In the old lattice a unimodular basis comprising the corresponding coordinate vectors and 1 puts B into C⊕0. Delete one of the two new tips from the extended tournament. In the same basis its alternating matrix is
```
[ C   0   w ]
[ 0   0   s ]
[−wᵗ −s   0 ].
```
Subtract (w_i/s)·1 from each old coordinate vector e_i. This is integral and makes the form C⊕[[0,s],[-s,0]]. Thus the reduced alternating form gains just one unimodular plane. All nonunit Smith factors survive, and the magnitude of every vertex-deleted Pfaffian stays the same. The statement for all principal deletions follows by the common kernel 1: the adjugate is a scalar times the all-ones matrix, so the principal cofactors coincide.

This does **not** preserve the spectrum. The Schur complement gives the extended characteristic polynomial
```
χ_B(z)·[z²+1+2z uᵗ(zI−B)⁻¹u].
```
In the cyclic five-tournament the two admissible fans (1,1,1,−1,−1) and (1,1,−1,1,−1) have squared B-images 40 and 8. Their seven-tournament characteristic polynomials therefore differ, already at the coefficient of z³, although their reduced alternating Smith forms agree.

There is a literal planar version of the *same elimination*. Subdivide an oriented edge u→v into u→x→y→v. The middle two-vertex block is the same unimodular skew plane. Eliminating it by integral congruence restores the original edge in the Schur complement; with unit weights a,b,c along the path the restored weight is ac/b. Therefore adding two vertices on a directed cycle also stabilizes its alternating form by a unit plane. Odd directed cycles retain nullity 1; even directed cycles retain nullity 2, from x_(i+1)=x_(i−1). Both have the same rooted local limit (a two-sided path) but have different global parity and coloring. The odd cycle C_(2r+1) is a degree-two Moore graph of diameter r; the primitive Pythagorean triple tree has three children and, away from its root, degree four rather than two. Its [three K₄ matchings](https://github.com/eliottcassidy2000/math/blob/c348170fd7158ae032f137b281c82f9bdb1277ac/07-reflections/fibonacci-boxes-farey-and-the-k4-matching-triple-opus-20260728.md) are a different exact local ternary structure, not a literal cycle tree.

For the planar comparison, every cycle is an induced unit-distance graph via a regular polygon of side one. The odd/even cycle coloring distinction carries over literally; it does not determine the plane's chromatic number. K₅ and K₃,₃ are the two planar obstructions, not planar duals of each other. [A Petersen flow comparison](https://github.com/eliottcassidy2000/math/blob/e2d995a66342d88d6bd15a1e2916586cd614891a/05-knowledge/results/petersen_kuratowski_flow_triangles_20261128/README.md) supplies a common marked model with distinct contraction and suppression costs. [The Collatz carry-area chart](https://github.com/eliottcassidy2000/math/blob/63b845996ea65935778c5f150f89b6550089556d/05-knowledge/results/collatz_same_seed_area_unit_contacts_20261209.md) explains the corresponding warning: an area-preserving lift need not preserve either edge lengths or one physical parity orbit in a fixed metric.

## 3. The staircase identity at powers one and two, and its exact failure on the growing diagonal

Use a positive consecutive split with m+1 terms on the left and m on the right, starting at a. Put D_k(a)=Σ_(j=0)^m(a+j)^k−Σ_(j=m+1)^(2m)(a+j)^k. Let S_j be the same difference for index powers. Then S₀=1 and S_j<0 for j≥1 (pair 1,…,m with m+1,…,2m and add 0^j). So D_k(a)/a^k increases strictly from negative infinity to 1. There is exactly one positive crossing. Since S₁=−m² and S₂=−m²(2m+1), the first-degree crossing is a=m² and the second-degree crossing is a=m(2m+1). Thus the stated linear and square progressions really are infinite, independently of how many terms are used. In particular the square case m=1 is (3,4,5), and m=2 is 10²+11²+12²=13²+14².

Now set k=m+1, as in the proposed growing exponent family. For every m≥2 the positive crossing lies in the narrow open interval
```
m³+2m²+(m−2)/12 < a < m³+2m²+(m−1)/12.
```
Neither endpoint can hide an integer in the interior; monicity of D_k excludes a rational crossing as well. Therefore no positive rational arithmetic progression in this order realizes the growing family from exponent three onward. The all-width nonexistence theorem for every exponent above two was proved by [Felten–Müller-Stach, Theorem 1 (2015)](https://ems.press/content/serial-article-files/45539?nt=1): they center the two blocks, retain only odd moments and combine a root bracket with 2-adic restrictions. The two-case coefficient certificate below gives an independent adjacent-twelfths location in the growing diagonal case, also treated by [the unmatched-slot approach](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-moments/degree-growing-consecutive-obstruction.md); it is not a priority claim for nonexistence.

**Certificate.** At a=A/12 let U(A)=1440 A⁵ times the truncation to j≤5 of Σ_j binom(m+1,j)S_j/a^j. The coefficients S'_j=12 S_j for j=0,…,5, in ascending powers of m, appear in the replay. All omitted terms are negative. For either endpoint a≥m²(m+1) the absolute omitted tail is at most
```
m Σ_(j≥6) (2/m)^j/j! ≤ (4/45)m^−5/(1−2/(7m)) < 1/(8m⁵).
```
This uses |S_j|≤m(2m)^j and binom(m+1,j)≤(m+1)^j/j!. At the lower endpoint A_L=12m³+24m²+m−2, all coefficients of −U(A_L) after m→m+2 are nonnegative with positive constant. At the higher endpoint A_U=A_L+1, all coefficients of 8m⁵U(A_U)−1440A_U⁵ after m→m+3 are nonnegative with positive constant. This proves the bracket for m≥3. At m=2, D₃(16)=−18 and 12³D₃(193/12)=15985. The first asymptotic correction strengthens the location: a=m³+2m²+(m−2)/12+7/(45m)+O(m^−2), by expanding the same first five terms (remainder O(m^−5), derivative of D_k(a)/a^k of order m^−3).

```js
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));const sc=(a,b)=>a.map(x=>x*b);
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
const pow=(a,n)=>{let b=[1n];for(let i=0;i<n;i++)b=mul(b,a);return b;};
const shift=(a,h)=>a.reduceRight((v,c)=>add(mul(v,[BigInt(h),1n]),[c]),[0n]);
const s=[[12],[0,0,-12],[0,0,-12,-24],[0,0,-6,-36,-42],[0,0,0,-24,-84,-72],[0,0,2,0,-70,-180,-124]].map(a=>a.map(BigInt));
function U(A){
 let f=[1n],u=[0n],fac=1n;
 for(let j=0;j<=5;j++){
  if(j){f=mul(f,[BigInt(2-j),1n]);fac*=BigInt(j);}
  u=add(u,sc(mul(mul(s[j],f),pow(A,5-j)),120n/fac * 12n**BigInt(j)));
 }return u;
}
const AL=[-2n,1n,24n,12n],AU=[-1n,1n,24n,12n];
const hi=add(mul([0n,0n,0n,0n,0n,8n],U(AU)),sc(pow(AU,5),-1440n)),lo=sc(U(AL),-1n);
const clean=a=>{while(a.length>1&&a.at(-1)===0n)a.pop();return a;};
const cert=[clean(shift(lo,2)),clean(shift(hi,3))];
if(cert.some(p=>p[0]<=0n||p.some(c=>c<0n)))throw Error('sign certificate failed');
console.log(cert.map(p=>({degree:p.length-1,constant:String(p[0])})));
```

Allowing independently chosen bases is a different question. Exact examples with all bases distinct are:
- 1³+3³+17³=13³+14³.
- 1⁴+2⁴+5⁴+24⁴=11⁴+17⁴+22⁴.
- 1⁵+2⁵+3⁵+12⁵+33⁵=5⁵+20⁵+26⁵+30⁵.
- 1⁶+2⁶+3⁶+32⁶+33⁶+35⁶=11⁶+17⁶+20⁶+29⁶+39⁶.

These witnesses do not supply an all-exponent construction.

# Independent movers strengthen the Moore spectral remainder bound

A 51-pin repair of a hypothetical degree-57 Moore guard is still open. The [earlier all-moved screen](https://github.com/eliottcassidy2000/math/blob/6c8ce42d2127b4657c0946c4255f07911281e6bf/research/moore-57-ferrers-48-to-56-pin-bound.md#follow-up-5156-with-an-all-moved-requirement-at-51) allowed residual orders 673 through 917. Keeping the zero adjacency between the chosen mover set and the survivors strengthens this to **673 through 777**. The maximum common-neighbor block is now **6 through 12** rather than 5 through 18. This is a necessary screen on the first candidate budget, not a construction or a proof of graph existence.

## A marked two-set spectral bound

Let A be the adjacency of the hypothetical graph on 3250 vertices. Its eigenvalues are 57,7,−8, so B=A+8I−J/50 is positive semidefinite. Let x indicate the m moved sites and y the r survivors. The marks matter: x and y are disjoint, the movers are independent, and there are *no* edges between movers and survivors. If a is the surviving average degree, the compressed Gram entries are

    xᵀBx = 8m − m²/50,
    xᵀBy = −mr/50,
    yᵀBy = r(a+8) − r²/50.

The determinant of this 2-by-2 Gram matrix is nonnegative. For m>0 this rearranges exactly to

    a ≥ 8r/(400−m) − 8.

The unmarked one-vector argument gives r/50−8. The new denominator is earned by the *same physical zero cut*, not by paying for independent roots again. More generally in a d-regular graph on n vertices with least eigenvalue −λ, the same argument gives a ≥ λ(d+λ)r/[nλ−(d+λ)m]−λ whenever the denominator is positive and the marks have the stated properties.

## Integer screen at 51

Write u=51−m, L=3250−58m−u, D=r−L. Use the [corrected overlap credit and three-path cap](https://github.com/eliottcassidy2000/math/blob/259dc34fa9e9a65c54fe8fad48dd5f797ecac7d9/research/moore-57-51-pin-bound-repaired-without-girth-seven.md): alongside the spectral lower bound use

    ar ≥ (57−m)r − min(57u,ur) + 6D;
    a[(a−1)²+1] ≤ r−1.

Pentagons remain legal. If the maximum block t is too concentrated, the two surviving branch centers and the matching between their leaf sets leave a hexagon: at least 56−2(m−t)−u matched pairs survive. Require that number to be below two. For overlap charge D, the pair-count and cut bounds are m(m−1)/t and t(m−t)+t−1. There is also a rounding bound: for a given mover the block contributions j−1 sum to m−1, and its fractional charges are (j−1)/j. With each j≤t, concavity of s/(s+1) shows the minimum is obtained by filling as many t−1 shares as possible and one remainder. Sum over movers; each actual block's charges sum to its duplicate charge j−1. The replay uses ceilings throughout.

Only m=51 survives this screen. The permissible residual bands by t are:

| t | r |
|---:|---:|
| 6 | 717–777 |
| 7 | 676–777 |
| 8 | 673–777 |
| 9 | 678–777 |
| 10 | 711–777 |
| 11 | 742–777 |
| 12 | 771–777 |

The cases m=0,1 fail even by the number of sites left before the 917 cap. The replay checks every remaining scalar case and does not enumerate graphs or assume transitivity.

```js
const out=[];for(let m=2;m<=51;m++){const u=51-m,L=3250-58*m-u;for(let t=2;t<=m;t++){if(56-2*(m-t)-u>=2)continue;const q=Math.floor((m-1)/(t-1)),j=(m-1)%(t-1);const min=Math.max(t-1+t*(m-t),Math.ceil(m*(m-1)/t),Math.ceil(m*(q*(t-1)*(j+1)+j*t)/(t*(j+1))));let hits=[];for(let r=Math.max(1,L+min);r<=917;r++){const D=r-L,local=(57-m)*r-Math.min(57*u,u*r)+6*D;
const [a,b]=(local*(400-m)>=r*(8*r-8*(400-m))?[local,r]:[8*r-8*(400-m),400-m]).map(BigInt);
if(a*((a-b)**2n+b*b)<=BigInt(r-1)*b**3n)hits.push(r);
}if(hits.length)out.push([m,t,min,hits[0],hits.at(-1),hits.length]);}}console.log(out);
```

**Archive lens.** The [weighted guard observation problem](observed-guard-repair-weighted-transversal-moore-seven.md) has a different zero transcript: there are no moved sites on the all-unchanged branch, so the marked two-set gain is absent there. The [Ferrers carry comparisons](zeckendorf-golden-norm-marked-sheet-unimodular-probes.md) similarly distinguish a joint constraint on named carriers from two standalone counts. None of these finite arguments gives a prime-gap or Hodge residue assertion.

## Follow-up: projecting first and rounding second lowers the cap to 775

This combines the two marked indicators with the [integer spectrum method](https://github.com/eliottcassidy2000/math/blob/31bd3385a05057da984b178da1e2d7c545c69ade/research/ramanujan_moore_57_integer_spectrum_observation_bounds.md). Write h=400−m, β=r/h, and let z=B y+β B x. Since B²=15B, its exact squared norm is

    ||z||² = 15r(a − (8r/h−8)).

On movers, z vanishes. For any other vertex v, write c=|N(v)∩M| and w=((A+8I)y)_v. Then z_v=w−β(8−c). Here w is an integer at least 6 on the deleted neighbors of movers, because each of 51 moved stars removes at most one of a deleted neighbor's 57 neighbors. On survivors c=0 and w≥14. Thus each such vertex pays the squared distance from β(8−c) to its permitted integer ray, not merely a fractional-mean penalty.

For m=51, let e_c be h² times that squared distance (for c=0 use the survivor ray). If n_c counts deleted neighbors with multiplicity c≥1, then the scaled squared norm is at least

    r e_0 + 51·57 e_1 + Σ_(c≥2) n_c (e_c − c e_1).

Fix any largest block t (reserve one copy), and relax the numbers of the remaining blocks to nonnegative reals. Their weights (c−1)n_c have fixed total D−(t−1) and fixed first moment 2550−t(t−1), since all mover pairs have unique common neighbors. The minimum of the linear objective can therefore be found on at most two sizes. The exact rational replay below excludes even this relaxed possibility at r=776 and r=777. It also excludes r=775 for t≥10. The possible order band is now **673–775**; all old lower endpoints stay unchanged.

```js
const h=349n,m=51n;
const abs=x=>x<0n?-x:x;
const max=(a,b)=>a>b?a:b;
function screen(r,t){
 const D=r-292n,K=2550n,d=D-(t-1n),k=K-t*(t-1n);
 if(d<=0n)return false;
 function err(c,l){const x=r*(8n-c);const j=max(l,x/h);return [abs(j*h-x),abs((j+1n)*h-x)].sort((a,b)=>a<b?-1:a>b?1:0)[0]**2n;}
 const e1=err(1n,6n), base=r*err(0n,14n)+m*57n*e1+err(t,6n)-t*e1;
 const w=c=>err(c,6n)-c*e1;
 let bestN=null,bestQ=1n;
 for(let i=2n;i<=t;i++) for(let j=i;j<=t;j++){
  if(i*d>k||j*d<k)continue;
  const q=i===j?i-1n:(j-i)*(i-1n)*(j-1n);
  const n=i===j?base*q+d*w(i):base*q+(j*d-k)*w(i)*(j-1n)+(k-i*d)*w(j)*(i-1n);
  if(bestN===null||n*bestQ<bestN*q){bestN=n;bestQ=q;}
 }
 if(bestN===null)return false;
 const den=15n*r*h*h*bestQ,a=(8n*r-8n*h)*(den/h)+bestN;
 return a*((a-den)**2n+den*den)<=(r-1n)*den**3n;
}
let tab=[];for(const [t,lo,hi] of [[6,717,777],[7,676,777],[8,673,777],[9,678,777],[10,711,777],[11,742,777],[12,771,777]]){
const r=[];for(let n=lo;n<=hi;n++)if(screen(BigInt(n),BigInt(t)))r.push(n);
tab.push([t,r[0],r.at(-1),r.length]);}console.log(tab);
```

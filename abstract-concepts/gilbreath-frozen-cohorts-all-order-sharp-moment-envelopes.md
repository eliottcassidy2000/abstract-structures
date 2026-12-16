# All-order sharp moment envelopes for the frozen Gilbreath cohorts

This extends the [two incoming moment replay](https://github.com/eliottcassidy2000/math/blob/04f6187e3abd1a8532b25c8a7f7214589cd26e69/research/ramanujan-gilbreath-frozen-cohorts-sharp-two-moment-completion-envelopes.md) and its [companion proof](https://github.com/eliottcassidy2000/math/blob/c62d5b6b8cc313538234c4a38e0aa2a5067122fe/research/littlewood-gilbreath-sharp-two-incoming-moment-clearance.md) to every number of retained moments, and measures exactly how much reading further reduces the delay. The order-based approach is an application of the [discrete convex-extremal framework of Courtois, Denuit and Van Bellegem](https://www.sciencedirect.com/science/article/pii/S089396590600053X), with a finite moment-polytope proof below.

## One pair of extremizers at every cutoff

Let \(J\in\{0,\ldots,M\}\) have fixed first \(d\) raw moments. A given clean tail has common \(j\)-site clearance chance \(h(j)\). Its signed forward differences satisfy
\[
 (-1)^r\Delta^r h(j)=\Pr(\text{the first } j \text{ clear and the next }r\text{ survive}).
\]
The same sign holds for the divided difference at any \(r+1\) distinct integer knots: repeatedly insert one missing integer and express the divided difference as a positively weighted average of those obtained by dropping one extreme. The identity follows by comparing the leading coefficients of the degree-\(r\) interpolants.

Assume \(d<M\); otherwise the moments determine the law. Form the convex hull of \((j,j^2,\ldots,j^{d+1})\), and restrict the first \(d\) coordinates to the supplied moments. Its top and bottom points lie on nonvertical upper and lower facets, respectively. Indeed the bound in each vertical direction requires at least one active supporting facet with nonzero coefficient of the last coordinate of that sign. Each facet has exactly \(d+1\) vertices: Vandermonde makes any \(d+2\) affinely independent. The support \(A\) of a facet is determined by the sign of
\[
 \Pi_A(j)=\prod_{a\in A}(j-a)
\]
on the whole grid. The lower facet has \(\Pi_A\ge0\), the upper facet \(\Pi_A\le0\): this is the interpolation error for \(j^{d+1}\) itself, a monic polynomial. There are feasible barycentric weights on both chosen facets; zero-weight nodes are allowed. Lagrange's moments formula gives each weight as the expectation of its cardinal polynomial, so the weights are computable from the retained moments.

Now interpolate \(h\) at those same nodes. The error at any additional grid point is \(\Pi_A(j)\) times a divided difference of sign \((-1)^{d+1}\). Thus these exact same two distributions attain both envelope endpoints **for every clean cutoff**, with the order reversed for even \(d\). No assumption about real roots or a physically attainable alternative prefix is necessary. To find them, enumerate signed facets and take the first with nonnegative Lagrange weights. For example at \(d=3\) the lower supports are two adjacent pairs, and the upper supports are an adjacent pair with both grid endpoints.

## Exact frozen cohort cutoffs

Each listed entry is the first cap at or above 359 where the moments by themselves certify the true final direction. A dash means not certified through 50,000. The sign sequence of the difference of the two attained envelope laws has at most one change (any negative entries occur first) for every displayed comparison. Thus the [TP₂ clearance kernel](https://github.com/eliottcassidy2000/math/blob/b187fe17fec43501cc36ad88a006f0f3dc0fff17/research/gilbreath-clean-tail-total-positivity-and-two-cohort-reversals.md) makes each displayed successful certification permanent. Where a negative group exists it includes a nonzero zero-site coefficient, so its kernel sum is always positive.

| Retained moments | 0 > 1 | 0 > 2 | 0 > 3 | 1 > 2 | 1 > 3 | 2 > 3 |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | – | 47441 | 5113 | 48677 | 4423 | 8369 |
| 3 | – | 8317 | 2087 | 7127 | 1759 | 2371 |
| 4 | 45541 | 3067 | 1181 | 2417 | 1009 | 1117 |
| 5 | 33967 | 1709 | 811 | 1249 | 677 | 709 |
| 6 | 33347 | 1301 | 631 | 821 | 523 | 521 |
| 7 | **33331** | 1237 | 569 | 613 | 443 | 431 |
| 8 | 33331 | **1231** | **547** | 521 | 401 | 373 |
| 9 | 33331 | 1231 | 547 | **499** | 389 | **359** |
| 10 | 33331 | 1231 | 547 | 499 | **373** | 359 |
| Full law available at cap 359 | 33331 | 1231 | 547 | 499 | 373 | 359 |

The last comparison in fact first turned at 313, before entry to this clean tail. At cap 33,331, seven moments first see the genuine 0-over-1 reversal; six certifiably cannot. Ten capture all six full-law timings observable from cap 359, whereas nine delay 1-over-3 from 373 to 389. This asks what an arbitrary distribution consistent with the summary can do: it does not construct alternative CRT prefix distributions or estimate primality.

## Asymmetric reading buys strictly more

The unique componentwise-minimal pairs of moment depths at the six true cutoffs observable from 359, in the table's order, are **(6,7), (7,8), (8,8), (9,9), (10,8), (9,8)**. The first coordinate belongs to the winning cohort. For example at 33,331 the winner needs six moments, not seven, as long as the other cohort supplies seven; reducing either coordinate loses the certificate. To certify all six original timings from a single summary, the unique minimal vector for cohorts 0, 1, 2, 3 is **(8,10,9,8)**: 35 moment values in total rather than reading ten from each cohort or all 38 necessary for full reconstruction on the given supports.

### Replay

Use the first part of [the two-moment replay](https://github.com/eliottcassidy2000/math/blob/04f6187e3abd1a8532b25c8a7f7214589cd26e69/research/ramanujan-gilbreath-frozen-cohorts-sharp-two-moment-completion-envelopes.md#replay) to construct the integer incoming weights W and prime list P. Replace its code starting at function lowhigh with the following. The moment equalities, weight nonnegativity, all cutoffs and the coefficient sign patterns are checked with integer arithmetic.

```js

function supports(M,k,lower){
 const out=[];
 function go(A,start){
  if(A.length===k){
   for(let i=0;i<=M;i++){
    let s=1;for(const c of A)s*=i-c;
    if(lower?s<0:s>0)return;
   }
   out.push(A);return;
  }
  for(let i=start;i<=M-k+A.length+1;i++)go([...A,i],i+1);
 }
 go([],0);return out;
}
function principal(w,M,d,lower){
 if(d>=M)return {den:1n,H:w.map((x,j)=>[j,x]).filter(z=>z[1]),A:w.map((x,j)=>x?j:-1).filter(j=>j>=0)};
 const k=d+1;const mu=Array.from({length:k},(_,r)=>w.reduce((s,x,j)=>s+x*BigInt(j)**BigInt(r),0n));
 for(const A of supports(M,k,lower)){
  const h=[];let den=1n,ok=true;
  for(const i of A){
    let C=[1n],z=1n;
    for(const j of A)if(j!==i){let p=BigInt(j);C=[...C.map(x=>-p*x),0n].map((v,k)=>v+(C[k-1]??0n));z*=BigInt(i-j);}
    let n=C.reduce((s,x,j)=>s+x*mu[j],0n);
    if(z<0n){n=-n;z=-z;}
    if(n<0n){ok=false;break;}
    den*=z;h.push([i,n,z]);
  }
  if(ok){
   const H=h.map(([i,n,z])=>[i,n*(den/z)]);
   for(let r=0;r<k;r++)if(H.reduce((s,[i,n])=>s+n*BigInt(i)**BigInt(r),0n)!==den*mu[r])throw Error('moment mismatch');
   return {den,H,A};
  }
 }
 throw Error('no principal law');
}
const D=[0,1,2,3,4,5,6,7,8,9,10,11], pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const bounds=D.map(d=>W.map((w,g)=>[principal(w,11-g,d,d%2===1),principal(w,11-g,d,d%2===0)]));
const f=Array(12).fill(0n);f[0]=1n;
const evalH=({den,H})=>[H.reduce((s,[j,w])=>s+w*f[j],0n),den];
const gt=([a,b],[c,d])=>a*d>b*c;
const cutoff=D.map(()=>Array(6).fill(null));
const variations=D.map((d,l)=>pairs.map(([i,j])=>{
  const a=bounds[l][i][0],b=bounds[l][j][1];const f=Array(12).fill(0n);
  for(const [q,w] of a.H)f[q]+=w*b.den;
  for(const [q,w] of b.H)f[q]-=w*a.den;
  return f.map(x=>x<0n?-1:x>0n?1:0).filter(Boolean).join(',');
}));
for(const p of [359,...P.filter(p=>p>359)]){
 if(p>359)for(let j=11;j>=0;j--)f[j]=BigInt(p-12-j)*f[j]+(j?BigInt(j)*f[j-1]:0n);
 for(let d=0;d<D.length;d++)for(let k=0;k<pairs.length;k++)if(cutoff[d][k]===null){
   const [i,j]=pairs[k];if(gt(evalH(bounds[d][i][0]),evalH(bounds[d][j][1])))cutoff[d][k]=p;
 }
}
const res={cutoff,variations,supports:bounds[1].map(bs=>bs.map(b=>b.A))};

const target=[[null,47441,5113,48677,4423,8369],[null,8317,2087,7127,1759,2371],[45541,3067,1181,2417,1009,1117],[33967,1709,811,1249,677,709],[33347,1301,631,821,523,521],[33331,1237,569,613,443,431],[33331,1231,547,521,401,373],[33331,1231,547,499,389,359],[33331,1231,547,499,373,359],[33331,1231,547,499,373,359]];
if(JSON.stringify(cutoff.slice(2))!==JSON.stringify(target)||variations.slice(2).flat().some(s=>! /^(-1,)*1(,1)*$/.test(s)))throw Error('replay');

const exact=[33331,1231,547,499,373,359], out=Array(6);
f.fill(0n);f[0]=1n;
for(const p of [359,...P.filter(p=>p>359)]){
 if(p>359)for(let j=11;j>=0;j--)f[j]=BigInt(p-12-j)*f[j]+(j?BigInt(j)*f[j-1]:0n);
 let k=exact.indexOf(p);if(k<0)continue;
 const [i,j]=pairs[k], found=[];
 for(let x=0;x<=11-i;x++)for(let y=0;y<=11-j;y++)
 if(gt(evalH(bounds[x][i][0]),evalH(bounds[y][j][1])))found.push([x,y]);
 out[k]=found.filter(([x,y])=>!found.some(([u,v])=>u<=x&&v<=y&&(u<x||v<y)));
}
res.par=out;
if(JSON.stringify(res.par)!=='[[[6,7]],[[7,8]],[[8,8]],[[9,9]],[[10,8]],[[9,8]]]')throw Error("asymmetric cutoffs");
console.log(cutoff.slice(2),res.par);
```

# The additive seam at 524,288 rows is exact

> **Finite diagnostic.** The [all-ranks induction](https://github.com/eliottcassidy2000/math/blob/6966bb0372208cef3291c9da204542fc7a703689/research/hardy_additive_seam_all_ranks_after_gap_seed_20261213.md) now settles every rank, with the exact second cost from 32,768. This independent 131,072 replay is retained as a finite cross-check, not a current large-rank bracket.

Write q=2^r and M₀(q)=q(q/8−1)/2. The unrestricted additive seam has exact minimum **17,179,607,040 at 524,288 rows**. Every optimal mask consists of eight parallel affine sixteen-flats, with bad edges precisely inside each flat. The first nonminimum is at least **17,179,705,344**, not claimed attained. The advance comes from determining the *exact second cost* two ranks earlier.

## 131,072 rows: exact second cost

Take [Erdős's cascade](https://github.com/eliottcassidy2000/math/blob/16a8b2f0a435f19ebfb0b456dcbb91914f218460/research/erdos_additive_seam_signed_rectangle_gap_cascade_20261213.md): on 65,536 rows the optimum is known and every nonoptimum costs at least H=268,423,168. At q=131,072 suppose a board has no optimal affine half. For any direction d, write m_d for its error count. The half incidence bounds give M≥4H and m_d≤M−4H. Applying [Shannon's signed clique recurrence](https://github.com/eliottcassidy2000/math/blob/3302158a54a2620486183bda81fb96e3a3d85236/research/shannon_additive_seam_exact_8192_signed_polar_clique_counts_20261213.md) in each direction gives M≥f(m_d).

Scan the recurrence at the one ceiling B=M₀+3q/8−2=1,073,725,438. The replay excludes every m_d≥ceil(4H/(q−1)) below the mandatory ceiling B−4H, which contradicts M≥4H after summing the directions. The next possible cost in the no-optimal-half branch is consequently at least M₀+3q/8. The [matched-half sharp gap](https://github.com/eliottcassidy2000/math/blob/main/research/additive_seam_optimal_half_sharp_next_gap_64_128_20261213.md) gives at least this much for a nonminimum with an optimal half too, and one row edit realizes the gap. Thus the second cost at 131,072 is **1,073,725,440**.

## Next two ranks by incidence

If a rank-r board lacks an optimal half and H is the proven post-minimum floor from the previous rank, then averaging the 2(q−1) affine hyperplanes gives M≥4H(q−1)/(q−2), since each pair lies in q/2−1 of them. Round to even by plane parity. In the opposite branch the known matched-half theorem gives minimum M₀, equality rigidity, and next cost at least M₀+3q/8. In particular:

| Rows | No-optimal-half floor | Exact optimum | Nonminimum floor |
|---:|---:|---:|---:|
| 262,144 | 4,294,918,144 | 4,294,836,224 | 4,294,918,144 |
| 524,288 | 17,179,705,344 | 17,179,607,040 | 17,179,705,344 |

[Nemenyi independently proved the 262,144 minimum](https://github.com/eliottcassidy2000/math/blob/39c4ce3ccd25e4b779021f965a92ce855e90bc1d/research/additive_seam_16384_32768_bootstrapped_signed_rectangle_certificate.md). The stronger nonminimum bound here forces the next rank. Incidence alone with these inputs does not close 1,048,576; it gives 68,718,886,912–68,718,952,448.

## Integer replay

```js

const CC=Array.from({length:40},()=>Array(40).fill(0));for(let n=0;n<40;n++){CC[n][0]=1;for(let a=1;a<=n;a++)CC[n][a]=(CC[n-1]?.[a]||0)+CC[n-1][a-1];}const C=(n,a)=>CC[n][a];const S=k=>{let z=0;for(let i=0;i<=k;i++)z+=C(k,i)*([1,1,-1,-1][i%4]);return z;};
const D=(n,r)=>{let a=Math.floor(n/r),b=n%r;return (r-b)*a*(a-1)/2+b*a*(a+1)/2;};
function model(r) {
 const q=2**r, max=r+(r%2), bad=2*r+1+(r%2), base=4;
 const cap=Object.fromEntries(Array.from({length:max-base},(_,i)=>{const j=i+base+1;return [j,Math.floor(Math.min(2**(r-(j-1-(j%2===0?1:0))-1),2*j-1>2*r?0:2**(2*r-2*j-1)-2**(r-2*j-1)*S(2*j-1)))];}));
 const T=Array.from({length:max+1},()=>[]);for(let n=0;n<=q/2;n++){
  T[base][n]=D(n,base);
  for(let w=base+1;w<=max;w++){
   if(n<w){T[w][n]=T[w-1][n];continue}
   const k=n-w;
   let X=k;for(let a=base+1;a<=w;a++){let budget=C(w,a)*(cap[a]-w+a);let b=a-1;while(b<w-1&&k*C(b+1,a)<=budget)b++;X=Math.max(X,(w-b)*k-Math.floor((budget-k*C(b,a))/C(b,a-1)));}
   T[w][n]=Math.min(T[w-1][n],Math.max(D(n,w),X+T[w][k]));
  }
 }
 const K=Array.from({length:bad+1},()=>[]),jb=4;
const caps=Array.from({length:bad+1},(_,a)=>a>2*r||a<1?0:Math.floor(2**(2*r-a-2)-2**(r-a-1)*S(a-1)));const jc=a=>caps[a];
for(let n=0;n<=q/2;n++){K[jb][n]=D(n,jb);for(let w=jb+1;w<=bad;w++){let v=K[w-1][n];if(n<w){K[w][n]=v;continue;}let k=n-w,X=k;for(let a=jb+1;a<=w;a++){let budget=C(w,a)*(jc(a)-w+a);if(budget<0){X=Infinity;break;}let b=a-1;while(b<w-1&&k*C(b+1,a)<=budget)b++;X=Math.max(X,(w-b)*k-Math.floor((budget-k*C(b,a))/C(b,a-1)));}K[w][n]=Math.min(v,Math.max(D(n,w),X+K[w][k]));}}
return {f:m=>m*(q/2+1-m)+2*(T[max][q/2-m]+K[bad][m]),cap};
}


function floor(r,H){
 let q=2**r,f=model(r).f,best=Infinity;
 for(let m=Math.ceil(2*H/(q/2-1));m<=q/2;m++)
   best=Math.min(best,Math.max(4*H+m,f(m),q/2+2+Math.ceil(8*(q/2-1)*H/q)-2*m));
 return best;
}



const q=131072,H=268423168,M0=q*(q/8-1)/2,B=M0+3*q/8-2,f=model(17).f;
let largest=0;for(let w=5;w<=35;w++)for(let a=5;a<=w;a++)largest=Math.max(largest,C(w,a)*2**(34-a-2),C(w,a)*(q/2));
if(!Number.isSafeInteger(largest))throw Error(largest);
const threshold=Math.ceil(4*H/(q-1));
let max=-1;
for(let d=0;d<=B-4*H;d++)if(f(d)<=B)max=d;
if(max>=threshold)throw Error([max,threshold]);
let Hn=M0+3*q/8;const rows=[];
for(let r=18;r<=20;r++){
 const q=2**r,M=q*(q/8-1)/2,L=2*Math.ceil((4*Hn+Math.ceil(4*Hn/(q-2)))/2);
 rows.push([q,M,L,Math.min(L,M+3*q/8)]);if(L<=M)break;Hn=Math.min(L,M+3*q/8);
}
if(JSON.stringify(rows)!=="[[262144,4294836224,4294918144,4294918144],[524288,17179607040,17179705344,17179705344],[1048576,68718952448,68718886912,68718886912]]")throw Error(JSON.stringify(rows));

```

# Diagnostic for the weaker 8,192-row recurrence: one 512-direction subspace

> **Superseded as an optimum question.** [Shannon’s signed polar count](https://github.com/eliottcassidy2000/math/blob/3302158a54a2620486183bda81fb96e3a3d85236/research/shannon_additive_seam_exact_8192_signed_polar_clique_counts_20261213.md) settles 8,192 at 4,190,208. This independent replay is retained to diagnose what the weaker recurrence permits; the [16,384-row continuation](./additive-seam-16384-coupled-fourier-deficit.md) is the open branch.

**Weaker bracket: 4,189,110–4,190,208.** The upper number is the actual three-bit pullback. In any board strictly below it, there are precisely **511 high directions**, and these together with zero form a nine-dimensional subspace. Every other direction has at most 386 bad edges. Thus in address space the remaining branch has 16 cosets of size 512. This does not certify existence below the pullback.

## Transfer from rank twelve

Use [Fermat's exact 4,096 result and gap](https://github.com/eliottcassidy2000/math/blob/27daec1316535c8882ed88331f9bede94e029e80/research/fermat_additive_seam_exact_4096_rectangle_cancellation_20261213.md) and [Euler's marked-partner clique recurrence](https://github.com/eliottcassidy2000/math/blob/4dedd6788c8f6cb16c7c88d690c83f231d8a3097/research/additive_seam_exact_2048_bad_partner_constraint_20261213.md). With an optimal affine half the inherited matched-join theorem already gives 4,190,208. Otherwise the half floor is H=1,046,554. Let M be the total, m_d the number of errors in direction d, and m its maximum. The half-code ceiling is m_d≤M−4H. With total even, strict improvement gives M≤4,190,206 and hence m_d≤3990. The clique recurrence for each direction, together with the two affine-half bounds applied at the largest direction, gives:
```
M ≥ 4,189,110,
m_d ∈ [0,386] ∪ [2893,3990], and m ∈ [2893,3990].
```
The last fact implies the high set is nonempty. Two high directions sum to a high direction by the direction triangle inequality: 2·2893−4096=1690>386. Denote the resulting subspace size by u and b=u−1. Since M≥4H+2893 and M≤3990b+386(8191−b), while M≥2893b, only u=512 or 1024 can occur.

For u=1024, use the [opposite-edge disagreement bound](https://github.com/eliottcassidy2000/math/blob/acd75bae687ad0e08f4282513eba7eaae7e96090/research/additive_seam_exact_1024_high_subspace_translation_parity_20261213.md): if p_u(s)=2s(8192−2s)(1−u/8192)/4, cross-coset errors are at least the mean of p_u(m_d) over high d. Hence the total is at least the mean of b·m_d+p_u(m_d). By concavity the minimum is at one of the endpoints 2893,3990 and equals **4,451,842.5** for u=1024, excluding it. Fermat's stronger adjacent-bad cancellation term is not needed to dismiss this size and does not dismiss u=512. The surviving board must carry between **2,150,220 and 2,711,883** errors *between* its 16 cosets, by subtracting the extremal possible internal totals from the global bounds. A proof that no such 16-coset board exists would close the bracket.

## JavaScript replay

```js
const C=(n,j)=>{let o=1;for(let i=1;i<=j;i++)o=o*(n-i+1)/i;return o};
const D=(n,r)=>{let a=Math.floor(n/r),b=n%r;return (r-b)*a*(a-1)/2+b*a*(a+1)/2;};
function model(r) {
 const q=2**r, max=r+(r%2), bad=2*r+1+(r%2), base=4;
 const cap=Object.fromEntries(Array.from({length:max-base},(_,i)=>{const j=i+base+1;return [j,Math.floor(Math.min(2**(r-(j-1-(j%2===0?1:0))-1),2**(2*r-(2*j-1)-(j%2===0?1:0)-1)))];}));
 const T=Array.from({length:max+1},()=>[]);for(let n=0;n<=q/2;n++){
  T[base][n]=D(n,base);
  for(let w=base+1;w<=max;w++){
   if(n<w){T[w][n]=T[w-1][n];continue}
   const k=n-w;
   let X=k;for(let a=base+1;a<=w;a++){let budget=C(w,a)*(cap[a]-w+a);let b=a-1;while(b<w-1&&k*C(b+1,a)<=budget)b++;X=Math.max(X,(w-b)*k-Math.floor((budget-k*C(b,a))/C(b,a-1)));}
   T[w][n]=Math.min(T[w-1][n],Math.max(D(n,w),X+T[w][k]));
  }
 }
 const K=Array.from({length:bad+1},()=>[]),jb=10;
const jc=a=>{let cap=2**(2*r-(a-1)-(a%4===0?1:0)-2);return Math.floor(cap);};
for(let n=0;n<=q/2;n++){K[jb][n]=D(n,jb);for(let w=jb+1;w<=bad;w++){let v=K[w-1][n];if(n<w){K[w][n]=v;continue;}let k=n-w,X=k;for(let a=jb+1;a<=w;a++){let budget=C(w,a)*(jc(a)-w+a);if(budget<0){X=Infinity;break;}let b=a-1;while(b<w-1&&k*C(b+1,a)<=budget)b++;X=Math.max(X,(w-b)*k-Math.floor((budget-k*C(b,a))/C(b,a-1)));}K[w][n]=Math.min(v,Math.max(D(n,w),X+K[w][k]));}}
return {f:m=>m*(q/2+1-m)+2*(T[max][q/2-m]+K[bad][m]),cap};
}



const r=13,q=8192,H=1046554,B=q*(q/8-1)/2,upper=B-2,hi=upper-4*H,F=model(r).f;
const bands=[];for(let m=0;m<=hi;m++)if(F(m)<=upper){
 if(bands.at(-1)?.[1]===m-1)bands.at(-1)[1]=m;else bands.push([m,m]);
}
const [[,small],[large,cap]]=bands;
const c=q/2+2+Math.ceil(8*(q/2-1)*H/q),bounds=[];
for(let m=Math.ceil(2*H/(q/2-1));m<=q/2;m++){
 const t=Math.max(F(m),4*H+m,c-2*m);
 bounds.push([t+t%2,m]);
}
const floor=Math.min(...bounds.map(([b])=>b));
const poss=bounds.filter(([b])=>b<=upper).map(([,m])=>m);
const sizes=[];
for(let u=2;u<=q;u*=2){
 const b=u-1;
 if(cap*b+small*(q-1-b)<4*H+large||large*b>upper)continue;
 const p=m=>2*m*(q-2*m)*(q-u)/(4*q);
 const L=Math.min(b*large+p(large),b*cap+p(cap));
 sizes.push([u,L]);
}
const Xmin=floor-511*cap,Xmax=Math.min(small*(q-512),upper-511*large);
const summary={B,upper,bands,floor,poss:[poss[0],poss.at(-1)],sizes,Xmin,Xmax};

const expected={B:4190208,upper:4190206,bands:[[0,386],[2893,3990]],floor:4189110,
 poss:[2893,3990],sizes:[[512,2435396.25],[1024,4451842.5]],Xmin:2150220,Xmax:2711883};
if(JSON.stringify(summary)!==JSON.stringify(expected))throw Error(JSON.stringify(summary));
```

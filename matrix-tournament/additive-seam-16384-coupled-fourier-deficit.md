# The 16,384-row seam floor rises to 16,768,584

> **Historical bound.** [The strengthened half-floor proof](https://github.com/eliottcassidy2000/math/blob/fb0f3d3381d7a53353a495d6ed593d9422a1a752/research/additive_seam_exact_16384_coupled_signed_caps_20261213.md) subsequently closed 16,384 at 16,769,024. The Fourier-deficit obstruction below is retained as an independent method at the weaker half input.

With the weaker half input, the unrestricted **bracket is 16,768,584–16,769,024**. A subminimum board, if one exists, must have exactly 1,024 high-error directions counting zero. The lower bound combines Shannon's signed polar caps, Fermat's rectangle cancellation, Lagrange's coupled mean, and a new Fourier obstruction when the high directions nearly saturate their individual caps.

## Coupled count through 16,768,582

Take [Shannon's signed clique recurrence](https://github.com/eliottcassidy2000/math/blob/3302158a54a2620486183bda81fb96e3a3d85236/research/shannon_additive_seam_exact_8192_signed_polar_clique_counts_20261213.md). With an optimal affine half the matched join already costs 16,769,024. Otherwise the half floor is H=4,190,456. Every direction obeys m_d≤h=M−4H; if the total M is below the pullback, even parity gives M≤16,769,022 and h≤7198. At that ceiling the signed recurrence leaves only m_d≤774 or m_d≥5754. Maximal direction occupancy is at least ceil(2H/8191)>774. The sum of two distinct high directions has occupancy at least 2·5754−8192>774 by the direction triangle inequality. The high directions plus zero therefore form a subspace U. The sum bounds (u−1)5754≤M≤(u−1)7198+(16384−u)774 permit only u=|U| of 1024 or 2048.

Use [Lagrange's coupled transverse-degree inequality](https://github.com/eliottcassidy2000/math/blob/678bdc0a91904353a713e77ba0b452b87edd8f41/research/additive_seam_8192_coupled_transverse_degree_floor_20261213.md). Set b=u−1, N=16384(16384/u−1), and let δ=Σ_(d∈U\0)(h−m_d). Transverse errors number X=M−bh+δ. With k=floor(2X/N), let S=k(2X−N(k+1)/2). The [rectangle cancellation theorem](https://github.com/eliottcassidy2000/math/blob/27daec1316535c8882ed88331f9bede94e029e80/research/fermat_additive_seam_exact_4096_rectangle_cancellation_20261213.md) requires bX−S≥Σ p(m_d), where p(m)=m(16384−2m)(1−u/16384)/2. The chord of concave p between l=5754 and h bounds the sum below by b·p(h)+δ[p(l)−p(h)]/(h−l). This exceeds the left-hand slope, since (p(l)−p(h))/(h−l)>b over the relevant scan. Thus the decisive coarse test is at δ=0. The integer replay eliminates u=2048 throughout and eliminates both sizes below 16,768,582.

## A Fourier obstruction at the first surviving total

At M=16,768,582 we have u=1024 and h=6758. The coarse chord gives δ≤2198. Use the [Walsh half-excess identity](https://github.com/eliottcassidy2000/math/blob/539957d2a8d8d565c566bf8672338591bf9b9bc6/research/additive_seam_64_divisible_lengths_216_floor.md): extend m_0=h and write
```
t(d)=h−m_d = (8/16384) Σ_(λ(d)=1) a_λ,  a_λ≥0.
```
The t are nonnegative integers, and this (weighted Hamming) function obeys t(d)≤t(e)+t(d+e). Averaging over e in U gives t(d)≤2δ/u, hence t(d)≤4 on U. Now use the tighter chord between h−4 and h in the same rectangle inequality: the replay gives **δ≤1698**.

Let K be the kernel of t on the full address space. Positivity implies that K is a subspace and t is constant on its cosets. Moreover K⊆U by the direction gap; every nonzero d with t(d)=0 is high. Summing the extended m_d over all directions yields |K| divides M+h. Here M+h=16,775,340≡4 (mod 8), giving |K|≤4.

Directional parities give t(d)≡ℓ(d) mod 2 for a linear functional ℓ, since h is even. If ℓ restricts to zero on U, each nonzero deficit is at least 2, giving δ≥2(1024−4)=2040. Otherwise write E=ker(ℓ|_U). On E\K every deficit is even positive, so the sum over E is at least 2(512−4)=1016. For a positive sum of linear indicators t, its sum on the complementary half is at least its sum on E: a summand independent of ℓ contributes equally to both halves, and one equal to ℓ contributes only to the complement. Thus **δ≥2032**, contradicting 1698 either way. Even parity now gives the stated lower bound.

This does not settle the remaining 440-error gap. The reusable point is that a nonnegative Walsh-excess array defines a direction metric: its triangle inequality and its parity-half mean can both remain useful after the clique and degree summaries.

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



const q=16384,H=4190456,lo=16767578,upper=16769022,F=model(14).f;
const bands=[];
for(let m=0;m<=upper-4*H;m++)if(F(m)<=upper){
 if(bands.at(-1)?.[1]===m-1)bands.at(-1)[1]=m;else bands.push([m,m]);
}
if(JSON.stringify(bands)!=="[[0,774],[5754,7198]]")throw Error("bands");
const [[,low],[l,hMax]]=bands, sizes=[];
for(let u=2;u<=q;u*=2){
 const b=u-1;if(hMax*b+low*(q-u)>=4*H+l&&l*b<=upper)sizes.push(u);
}
if(String(sizes)!=="1024,2048")throw Error("sizes");
function ingredients(M,u){
 const h=M-4*H,b=u-1,N=q*(q/u-1);
 const P=m=>16*m*(q-2*m)*(q-u)/q; // 32 times p
 const R=delta=>{const x=M-b*h+delta,k=Math.floor(2*x/N);
  return 32*(b*x-k*(2*x-N*(k+1)/2))-b*P(h);};
 return {h,b,P,R};
}
let first;
for(let M=lo;M<=upper;M+=2)for(const u of sizes){
 const {h,b,P,R}=ingredients(M,u);
 if(h!==l&&P(h)-P(l)>=-32*b*(h-l))throw Error("slope");
 if(R(0)>=0){if(u!==1024)throw Error("large size");first??=M;}
}
if(first!==16768582)throw Error(first);
const {h,b,P,R}=ingredients(first,1024);
let D1=0,D2=0;
for(let d=0;d<=b*(h-l);d++)if((h-l)*R(d)>=d*(P(l)-P(h)))D1=d;
for(let d=0;d<=D1;d++)if(4*R(d)>=d*(P(h-4)-P(h)))D2=d;
if(D1!==2198||D2!==1698||(first+h)%8!==4)throw Error(String([D1,D2]));

```

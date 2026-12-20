# A bank of compatible loss ledgers, through depth 15

Consider a real absolute-difference cone with apex deficit δ=M−apex and endpoint distances d_L,d_R from {0,M}. The following are upper bounds on min(d_L,d_R)/δ, not claims of sharpness:

| depth | certified upper bound |
|---|---:|
| 12 | 28 |
| 13 | 6160/137 |
| 14 | 8253/115 |
| 15 | 18837/179 |

[Hadamard's two-sided loss ledger](https://github.com/eliottcassidy2000/math/blob/f75903a9f0dd502d29c94b5e3cd5ec22a5d37c31/research/gilbreath-two-sided-loss-ledgers-depth-thirteen.md) gave 455/16 at depth 12 and 5488/121 at 13. Two changes give these certificates:

1. At a bit-zero child certification, try every mixed choice of a ledger bound or the universal named-site bound at each of the three positions. The sum of the selected forms is a single valid linear bound on the same loss simplex. In particular this does **not** take a coordinatewise minimum of two upper forms, which need not be valid.
2. Keep a bank of separately valid lower selectors, not a single norm score. In addition to the original selector, try total sum, largest entry, largest minimum entry, and each unit-loss coordinate. Their resulting endpoint upper forms all hold on the same cone. We may pair the left form from one selector with the right form from another, then certify the maximum of their minimum by the two-dimensional convex hull. Taking the best such bound does not combine incompatible losses.

If δ≥M/T, the elementary bound T/2 takes over. Otherwise all bit certifications below apply, since three deviations bounded by Tδ<M cannot have a known bit-zero child and opposite parent bits. A bit-one child always forces opposite parents and the deviation sum identity. The ledger state and replay follow Hadamard; universal fallbacks are the [position-specific constants](https://github.com/eliottcassidy2000/math/blob/d47417a262c1273e2b22f989b4f9aba7c11bb915/research/gilbreath-real-cap-sharp-position-by-position-stability.md). Reflection allows the first turn bit to be fixed. Sorting by the original single-selector upper bound avoids refining paths already below the largest certified value found.

## Replay

All choices and comparisons in the proof use integers or integer cross-products; divisions in the replay are for display (or computing exact small binomial coefficients). This concerns synthetic real cones, not the uncapped prime-gap wall.

```js

function run(n,T){
 const Z=Array(n+1).fill(0), cap=(n,i)=>{let N=Math.max(i,n-i)-1,a=1;if(N<0)return a;for(let j=1;j<=(N>>1);j++)a=a*(N+1-j)/j;return a};
 function same(x,y,z,cx,cy,cz){const a=[x,y,z],c=[cx,cy,cz];for(let mask=1;mask<7;mask++){let m=-Infinity;for(let i=0;i<=n;i++){let v=0;for(let j=0;j<3;j++)v+=(mask>>j&1)?c[j]:a[j][i];if(v>m)m=v;}if(m<=T)return true;}return false;}
 const caps=Array.from({length:n+1},(_,k)=>Array.from({length:k+1},(_,i)=>cap(k,i)));
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]), mx=a=>Math.max(...a);
 const eq=Array.from({length:n},(_,k)=>Z.map((_,r)=>+(k===r))),tail=Array.from({length:n},(_,k)=>Z.map((_,r)=>+(k<r)));
 function pairs(w,pick){
 let U=[Z],L=[Z],bits=[1],p=0;
 for(let k=0;k<n;k++){
 let step=(w>>k)&1,m=p+step,s=p+1-step,u=[],l=[],bt=Array(k+2).fill(-1);
 u[m]=l[m]=tail[k];u[s]=l[s]=eq[k];bt[m]=1;bt[s]=0;
 function one(i,j,h){
 if(bits[h]===1){u[i]=sub(U[h],l[j]);l[i]=pick(Z,sub(L[h],u[j]));if(bt[j]>=0)bt[i]=1-bt[j];}
 else {u[i]=add(u[j],U[h]);l[i]=pick(Z,sub(l[j],U[h]),sub(L[h],u[j]));if(bits[h]===0&&bt[j]>=0&&(mx(add(add(u[i],u[j]),U[h]))<=T||Math.min(mx(u[i]),caps[k+1][i])+Math.min(mx(u[j]),caps[k+1][j])+Math.min(mx(U[h]),caps[k][h])<=T || same(u[i],u[j],U[h],caps[k+1][i],caps[k+1][j],caps[k][h])))bt[i]=bt[j];}
 }
 for(let i=p-1;i>=0;i--)one(i,i+1,i);
 for(let i=p+2;i<k+2;i++)one(i,i-1,i-1);
 U=u;L=l;bits=bt;p=m;
 }return [U[0],U[n]];
 }
 const pickS=score=>(...ls)=>{let b=ls[0],v=score(b);for(let j=1;j<ls.length;j++){let s=score(ls[j]);if(s>v){b=ls[j];v=s;}}return b};
 const base=pickS(a=>a.reduce((v,x)=>v+x*Math.abs(x),0));
 const opts=[pickS(a=>a.reduce((s,x)=>s+x,0)),pickS(a=>mx(a)),pickS(a=>-mx(a.map(x=>-x))), ...Array.from({length:n+1},(_,i)=>pickS(a=>a[i]))];
 function hub(a,b){
 let P=0,Q=1, pair=[0,0];
 for(let i=0;i<=n;i++){let p=Math.min(a[i],b[i]);if(p*Q>P){P=p;Q=1;pair=[i,i]}}
 for(let i=0;i<=n;i++)for(let j=i+1;j<=n;j++){let ci=a[i]-b[i],cj=a[j]-b[j];if(ci*cj>=0)continue;let p=a[i]*(-cj)+a[j]*ci,q=ci-cj;if(q<0){p=-p;q=-q}if(p*Q>P*q){P=p;Q=q;pair=[i,j]}}
 return {P,Q,pair,v:P/Q};
 }
 let W=[];for(let w=0;w<1<<n;w+=2){let [a,b]=pairs(w,base),H=hub(a,b);W.push({w,a,b,H})}
 W.sort((a,b)=>b.H.P*a.H.Q-a.H.P*b.H.Q); const first=W[0].H;let ans={v:T/2,P:T,Q:2},witness,processed=0;
 for(let {w,a,b,H} of W){if(H.P*ans.Q<=ans.P*H.Q)break;processed++;let L=[a],R=[b];
 for(let f of opts){let [l,r]=pairs(w,f);L.push(l);R.push(r);}
 let h=H;for(let a of L)for(let b of R){let g=hub(a,b);if(g.P*h.Q<h.P*g.Q)h=g;}
 if(h.P*ans.Q>ans.P*h.Q){ans=h;witness=w.toString(2).padStart(n,"0").split("").reverse().join("");}
 }
 return {n,T,first,ans,witness,processed};
}
for (let [n,T,P,Q] of [[12,56,28,1],[13,88,6160,137],[14,136,8253,115],[15,208,18837,179]]) {
  const {ans} = run(n,T);
  if (ans.P*Q !== P*ans.Q) throw Error(JSON.stringify(ans));
}
```

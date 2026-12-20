# Mixed endpoint ledgers at depth seventeen

For a real absolute-difference cone with base entries in [0,M] and deficit δ=M−apex, the smaller endpoint distance to {0,M} is bounded by **(1239/5)δ** at depth 17. This is an upper bound, not an attained value or a result about prime gaps. At depth 16 the same replay gives 66276/359, superseded by [Lagrange's 60984/337](https://github.com/eliottcassidy2000/math/blob/5923817e0dffa06f41fd598568a8625405ecd778/research/lagrange-gilbreath-depth-sixteen-mixed-certification.md).

This extends [the mixed cap-bit and selector-bank replay](https://github.com/eliottcassidy2000/abstract-structures/blob/2ecdbf2a85289de7a62a0dbd55fb142249c0f5cc/abstract-concepts/gilbreath-balanced-finite-ledger-bank-depth15.md) and the earlier [signed lower-form experiment](https://github.com/eliottcassidy2000/abstract-structures/blob/a1853380fd2a3e5476ec739ebb9dab38e9140430/abstract-concepts/gilbreath-two-sided-loss-ledger-depth-fifteen.md). For fixed turn word and near-cap regime, all upper forms in a shore's bank are valid on the same loss vector. Their convex combinations are likewise valid. The code adds combinations of two whole forms in steps of 1/8, then removes coefficientwise dominated **whole forms**. It does not mix coefficients independently. Each retained pair is tested at vertices and diagonal crossings of its convex hull, as in the earlier method. The depth-17 run uses threshold T=460, 65,536 reflected words, and refines six paths; the last bottleneck is `00000111111111110` with its crossing on columns 4 and 10 (zero-based). For δ≥M/T the fallback is T/2; δ=0 is the binary cap case. No claim is made that the added grid improves every depth.

## Exact optimal bank relaxation

With all endpoint forms as rows of one matrix A (left and right both included), the optimal uniform bank bound is
`max_{λ in Δ} min_i (Aλ)_i = min_{θ in Δ} max_j (θᵀA)_j`.
The equality follows from finite linear programming duality. On the right every convex mixture is itself an upper bound for the smaller actual endpoint distance, since each row bounds one endpoint. This gives a direct next test on the six remaining paths. Restricting to two forms per shore can cost something even after allowing arbitrary mixing fractions: give the left three forms (3,0,0), (0,3,0), (0,0,3), and the right the constant (3,3,3). The full bank value is 1 (attained at uniform λ), while the best use of only two different left forms is 3/2. This example is about the relaxation, not a physical cone.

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
 const mix=(A)=>{const z=A.map(a=>a.map(x=>8*x));for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let t=1;t<8;t++)z.push(A[i].map((x,r)=>t*x+(8-t)*A[j][r]));const a=[...new Map(z.map(v=>[v.join(),v])).values()];return a.filter(v=>!a.some(u=>u!==v&&u.every((x,r)=>x<=v[r])))};
 if(h.P*ans.Q>ans.P*h.Q){const A=mix(L),B=mix(R);for(const a of A)for(const b of B){const g=hub(a,b);g.Q*=8;if(g.P*h.Q<h.P*g.Q)h=g;}h.v=h.P/h.Q;}
 if(h.P*ans.Q>ans.P*h.Q){ans=h;witness=w.toString(2).padStart(n,"0").split("").reverse().join("");}
 }
 return {n,T,first,ans,witness,processed};
}
for (const [n,T,P,Q] of [[15,208,18837,179],[16,310,66276,359],[17,460,1239,5]]) {
  const {ans}=run(n,T);
  if(ans.P*Q!==P*ans.Q) throw Error(JSON.stringify(ans));
}
```

The original arithmetic runs compare integer cross products. The decimal v field is display only. Compare the [integer unit-deficit census](https://github.com/eliottcassidy2000/math/blob/cdff463c0251917fc5a90e0948fee3a308fe04f3/research/cauchy-gilbreath-unit-deficit-exact-balanced-endpoints.md), where each allowed loss vector is a single coordinate rather than an arbitrary point in the simplex, and even that coordinate has to lift to genuine folds.

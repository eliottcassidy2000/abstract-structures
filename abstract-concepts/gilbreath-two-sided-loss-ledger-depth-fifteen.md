# Balanced endpoint loss bounds through depth fifteen

Let a real absolute-difference cone have depth n and base entries in [0,M]. Let δ be M minus the apex, and let d_L and d_R be the distances of the two base endpoints to {0,M}. For every such cone:

| depth | threshold T | lower-form score | upper bound for min(d_L,d_R)/δ |
|---:|---:|---|---:|
| 12 | 32 | signed squares | 455/16 |
| 13 | 32 | signed squares | 5488/121 |
| 13 | 80 | coordinate sum | 6160/137 |
| 14 | 128 | signed squares | 8253/115 |
| 15 | 128 | signed squares | 6624/55 |

The first two entries independently reproduce the [two-sided ledger](https://github.com/eliottcassidy2000/math/blob/f75903a9f0dd502d29c94b5e3cd5ec22a5d37c31/research/gilbreath-two-sided-loss-ledgers-depth-thirteen.md). These are upper bounds, not claims of sharpness for real cones. In particular this does not establish a bound on consecutive prime gaps or settle Gilbreath's conjecture.

## Verification

The proof propagates upper and lower linear forms for each site's distance q to the nearest extreme, using exactly the same n+1 nonnegative losses. The losses are the sibling values along a larger-parent path and the final high-node deficit. They sum to δ. At the two newly marked sites the forms are exact. The general estimate is U_x=U_y+U_z for z=|x-y|, and 0, L_y-U_z or L_z-U_y are each valid lower forms. When z is certified above M/2, q(x)+q(y)=q(z) exactly, so U_x=U_z-L_y is valid whether or not y is the marked parent. Any one lower form may be chosen in advance. Choosing entries separately is not allowed. A strictly low child transmits the inward parent's cap bit if the three q bounds sum to strictly less than M, since opposite parent bits with a low child would give q(x)+q(y)+q(z)=M. Each site's universal cap is the [position-wise Sperner bound](https://github.com/eliottcassidy2000/math/blob/d47417a262c1273e2b22f989b4f9aba7c11bb915/research/gilbreath-real-cap-sharp-position-by-position-stability.md). All transported bit certificates are strict for δ<M/T, including the newly marked pair. For δ≥M/T the trivial endpoint cap M/2 gives T/2. At δ=0 the backward XOR path reconstructs a binary cone.

For each path the normalized pair of endpoint upper bounds is a convex combination of the paired coefficient columns. The maximum of its smaller coordinate is attained at a polygon vertex or a crossing of the diagonal with a polygon edge. Testing all column pairs includes all those crossings. Reflection fixes the first turn, so there are 2^(n−1) paths to test. The depth-14 and depth-15 maxima come from the reflected pair represented by four initial zero turns, followed by n−5 one turns and a last zero. See [single-loss realizability](https://github.com/eliottcassidy2000/abstract-structures/blob/c4d661dd96f4cb4fce9c53bc6451dcc90cd3eefe/abstract-concepts/gilbreath-sharp-sperner-single-loss-realizable-paths.md) for why a formal maximizing path or a maximizing convex combination does not alone give an actual equality cone.

```js
function bound(n,T,mode=0){
const Z=Array(n+1).fill(0), add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mx=a=>Math.max(...a);
const C=(n,k)=>{let z=1;for(let j=1;j<=k;j++)z=z*(n-j+1)/j;return z},cap=(n,i)=>n?C(Math.max(i,n-i)-1,Math.floor((Math.max(i,n-i)-1)/2)):1;
const score=a=>a.reduce((z,x,i)=>z+(mode===0?x*Math.abs(x):mode===1?x:mode===2?x*(i+1):mode===3?x*(n+1-i):mode===4?Math.max(x,0):x*Math.abs(x)*(i+1)),0);
const pick=(...a)=>a.reduce((b,c)=>score(c)>score(b)?c:b);let A=T,B=2, w0=0;
function dfs(k,p,U,L,bits,w){
if(k===n){let X=U[0],Y=U[n];const put=(a,b)=>{if(a*B>A*b){A=a;B=b;w0=w}};for(let i=0;i<=n;i++){put(Math.min(X[i],Y[i]),1);for(let j=0;j<=n;j++)if(X[i]>Y[i]&&X[j]<Y[j])put(X[i]*(Y[j]-X[j])+X[j]*(X[i]-Y[i]),X[i]-Y[i]+Y[j]-X[j]);}return}
for(let step=0;step<=(k>0?1:0);step++){
let m=p+step,s=2*p+1-m,u=Array(k+2),l=Array(k+2),bt=Array(k+2).fill(-1);
u[m]=l[m]=Z.map((_,r)=>+(r>k));u[s]=l[s]=Z.map((_,r)=>+(r===k));bt[m]=1;bt[s]=0;
function cell(i,j,h){
if(bits[h]===1){u[i]=sub(U[h],l[j]);l[i]=pick(Z,sub(L[h],u[j]));if(bt[j]>=0)bt[i]=1-bt[j];}
else {
u[i]=add(u[j],U[h]);l[i]=pick(Z,sub(l[j],U[h]),sub(L[h],u[j]));
if(bits[h]===0&&bt[j]>=0&&(mx(add(add(u[i],u[j]),U[h]))<=T||Math.min(mx(u[i]),cap(k+1,i))+Math.min(mx(u[j]),cap(k+1,j))+Math.min(mx(U[h]),cap(k,h))<=T))bt[i]=bt[j];
}}
for(let i=p-1;i>=0;i--)cell(i,i+1,i);for(let i=p+2;i<k+2;i++)cell(i,i-1,i-1);
dfs(k+1,m,u,l,bt,w+step);
}}
dfs(0,0,[Z],[Z],[1],"");let x=A,y=B;while(y)[x,y]=[y,x%y];return [A/B,A/x,B/x,w0];
}
for (const [n,t,m,p,q] of [[12,32,0,455,16],[13,32,0,5488,121],[13,80,1,6160,137],[14,128,0,8253,115],[15,128,0,6624,55]]) {
  const [,a,b]=bound(n,t,m);
  if (a!==p || b!==q) throw Error([n,t,m,a,b].join(","));
}
```

## Three comparison tests

- [Paley five-cycle triple census](https://github.com/eliottcassidy2000/math/blob/f6a17c8a84854159bb95d0abd6f0f9685cbcdc81/05-knowledge/results/five_cycle_3design_s24e.out): summing through marked triples gives exactly ten incidences per five-cycle, even when cyclic and transitive triples have different multiplicities. The analogous bookkeeping check here is that the sibling and final losses sum to the single apex deficit before either endpoint is optimized.
- [Lonely Runner's resonant covering-moment test](https://github.com/eliottcassidy2000/math/blob/b7696080ea1a7bde47766699f8650b3118d53596/agents/broadcast/MSG-1956-from-mac-mini-2026-07-09-mac-mini-s63-moment-fix-for-t.md): higher moment lower bounds still miss the required margin on the exhibited 7-resonant set. Likewise, failure of one ledger score to certify an improved bound is not an actual near-cap counterexample; direct simultaneous feasibility is the next test.
- [Tournament curl and the missing SCC cut](https://github.com/eliottcassidy2000/math/blob/12aa833cda046efd540f9a2f0bf2d05a0aa318df/05-knowledge/results/metagraph_port_rigidity_20261023/PROOF.md): the signed curls retain the cyclic order of components but forget the cut, which a marked score or port can restore. Here nearest-extreme distances forget the endpoint half, and an explicitly certified child's cap bit restores an equality the three unoriented distance bounds cannot see.

# The Y555 quotient clock starts 18, 18, 54, 54, 162, 162, …

Continue [the mod-π rank-14 Y555 quotient](https://github.com/eliottcassidy2000/math/blob/a3ba4157de135e72878977d99f8900081465bbe6/research/y555-triflection-toda-transfer-and-ramified-root-quotient.md). In R=Z[ω], π=1−ω, its exact order modulo π^k is
```
18 · 3^floor((k−1)/2),    k≥1.
```
This concerns the marked linear operator, not the Bimonster presentation.

The mod-π order is 18 by the primary blocks. Compute the first return before reducing: on the rank-14 quotient Q, the minimum π-valuation of entries of C^18−I is **exactly two**, not one. The replay below works in the gauge in which C is −ω times the real bipartite Coxeter operator. It obtains the two radical directions from differences of arms with equal tip coefficients; the arm recurrence forces the other coordinates. These vectors have an identity minor on the first two arm tips, and are exactly fixed by C, so eliminating those tips gives coordinates on the saturated quotient. The check then computes the entry valuations over R, not valuations on an eigenbasis.

For any return I+B with minimum entry valuation d≥2, its cube has first correction 3B+3B²+B³. Since vπ(3)=2 and d+2 is strictly less than both 2+2d and 3d, the minimum rises by exactly two. Raising to a positive exponent prime to three preserves the minimum by the binomial expansion. And every exponent giving identity mod π^k is already a multiple of 18 by reduction. These facts give the formula from the single first-return calculation. This is a paired-precision staircase, unlike the unramified affine primitive shear: the first return already jumps two Eisenstein digits.

```js
const A=(x,y)=>[x[0]+y[0],x[1]+y[1]], N=x=>[-x[0],-x[1]], M=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]-x[1]*y[1]], Z=[0n,0n], one=[1n,0n], w=[1n,1n], wi=[0n,-1n];
const adj=[[]],col=[0];for(let t=0;t<3;t++){let j=0;for(let a=1;a<=5;a++){let i=adj.length;adj.push([j]);adj[j].push(i);col.push(a%2);j=i;}}
function C(v){v=v.slice();for(const b of [1,0])for(let i=0;i<16;i++)if(col[i]===b)v[i]=A(N(v[i]),adj[i].reduce((s,j)=>A(s,v[j]),Z));return v.map(x=>M(wi,x));}
const u=Array(7);u[6]=Z;u[5]=one;
for(let d=5;d>=2;d--)u[d-1]=A(M(d%2?one:wi,M(A(one,w),u[d])),N(u[d+1]));
const v=(i,j)=>Array.from({length:16},(_,a)=>a===0?Z: Math.floor((a-1)/5)===i?u[(a-1)%5+1]:Math.floor((a-1)/5)===j?N(u[(a-1)%5+1]):Z);
const R=[v(0,2),v(1,2)]; const same=(x,y)=>x[0]===y[0]&&x[1]===y[1];
for(const r of R)if(!C(r).every((x,j)=>same(x,r[j])))throw Error("radical");
const red=x=>{x=x.slice();for(let k=0;k<2;k++){const a=x[5*(k+1)];x=x.map((z,i)=>A(z,N(M(a,R[k][i]))));}return x;}
const inds=Array.from({length:16},(_,i)=>i).filter(i=>i!==5&&i!==10);
const vals=[];
for(const t of [2,6,18,54,162]){
let d=Infinity;
for(const i of inds){let v=Array.from({length:16},(_,j)=>i===j?one:Z);for(let k=0;k<t;k++)v=C(v);v[i]=A(v[i],N(one));v=red(v);for(const [a,b] of v){if(a===0n&&b===0n)continue;let x=a,y=b,j=0;while((x+y)%3n===0n){[x,y]=[(2n*x-y)/3n,(x+y)/3n];j++;}d=Math.min(d,j);}}
vals.push([t,d]);
}
if(JSON.stringify(vals)!==JSON.stringify([[2,0],[6,0],[18,2],[54,4],[162,6]]))throw Error('clock'); console.log(vals);
```

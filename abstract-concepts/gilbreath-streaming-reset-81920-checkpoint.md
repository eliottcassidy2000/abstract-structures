# Two more verified streaming checkpoints for Gilbreath

Continue [the 65,536-gap marked reset](https://github.com/eliottcassidy2000/math/blob/594ef5f1141c15264e0d74bef0d0d3d0ecfbcca9/research/shannon-gilbreath-streaming-two-stride-reset-65536.md) by the exact same two-stride envelope; the prior depth 17,081 reset is the only inherited base case. This replay uses the unchanged envelope, independently of the [one-gateway optimization](https://github.com/eliottcassidy2000/abstract-structures/blob/236a105fd4a6baa6e228baa2d333062b35673c58/abstract-concepts/gilbreath-two-stride-one-gateway-exact-credit.md).

| Half-gaps after 3 | Last prime | Reset depth | Binary width | Depth-increasing diagonals since base |
|---:|---:|---:|---:|---:|
| 73,728 | 933,649 | 25,277 | 48,451 | 3,511 |
| 81,920 | 1,047,131 | 29,024 | 52,896 | 5,112 |

There are 64,912 independent two-choice coarse colors at the final checkpoint. Notice that the first block adds 8,192 gaps but costs 8,196 depth, losing four binary cells; the next block gains 4,445 cells. These finite data reject the idea that the width must be monotone at such checkpoints. They do not prove a sublinear reset depth.

```js
const N=81920,base=65536,cut=17081,sa=new Uint8Array(1200000),P=[];
for(let p=2;p<sa.length&&P.length<N+2;p++)if(!sa[p]){P.push(p);if(p*p<sa.length)for(let j=p*p;j<sa.length;j+=p)sa[j]=1}
if(P.length!==N+2)throw Error("sieve");
const G=new Int16Array(N),lo=new Int16Array(N),hi=new Int16Array(N),par=new Uint8Array(N);
for(let i=0;i<N;i++){let x=(P[i+2]-P[i+1])/2;G[i]=x;lo[i]=x<3?x:3+4*Math.floor((x-3)/4)+((x-3)&1);hi[i]=lo[i]+(x>=3?2:0);par[i]=x&1}
const L=Array.from({length:3},()=>new Int16Array(N)),H=Array.from({length:3},()=>new Int16Array(N)),computed=[-1,-1,-1];
function parity(j,r){let v=0;for(let b=r;;b=(b-1)&r){v^=par[j-b];if(!b)break}return v}
const start=base-cut-2; let checkslow=0;
function fill(j,to){if(j<start||to<=computed[j%3])return;let z=j%3;for(let r=computed[z]+1;r<=to;r++){let b=parity(j,r);L[z][r]=H[z][r]=b;}computed[z]=to;}
let d=cut,raises=0,checks=[];
for(let j=start;j<N;j++){
 let z=j%3,i=(j+2)%3,k=(j+1)%3,A=L[z],B=H[z],l=L[i],h=H[i],l2=L[k],h2=H[k];
 A[0]=lo[j];B[0]=hi[j];computed[z]=0;
 let stop=Math.min(d,j-start);
 if(j>=base){fill(j-1,stop-1);fill(j-2,stop-2)}
 for(let r=1;r<=stop;r++){
  let p=(l[r-1]^A[r-1])&1;A[r]=Math.max(p,l[r-1]-B[r-1],A[r-1]-h[r-1]);let v=Math.max(h[r-1]-A[r-1],B[r-1]-l[r-1]);if(r>1)v=Math.min(v,Math.max(h2[r-2]-A[r-2],B[r-2]-l2[r-2]));B[r]=v;
 }
 computed[z]=stop;
 if(j===base-1&& (B[d]>1||A[d]!==B[d]))throw Error("base");
 if(j>=base){
  const old=d;while(B[d]>1&&d<j){let r=++d;checkslow++;fill(j-1,r-1);fill(j-2,r-2);let p=(l[r-1]^A[r-1])&1;A[r]=Math.max(p,l[r-1]-B[r-1],A[r-1]-h[r-1]);B[r]=Math.min(Math.max(h[r-1]-A[r-1],B[r-1]-l[r-1]),Math.max(h2[r-2]-A[r-2],B[r-2]-l2[r-2]));computed[z]=r;}
  if(B[d]>1)throw Error(['unproved',j,d]);
  if(d>old)raises++;
  if((j+1)%8192===0)checks.push([j+1,d,j+1-d,P[j+2],raises]);
 }
}
const expected=[[73728,25277,48451,933649,3511],[81920,29024,52896,1047131,5112]];if(JSON.stringify(checks)!==JSON.stringify(expected)||checkslow!==11943||G.filter(s=>s>=3).length!==64912)throw Error("checkpoint");console.log(checks);
```

# Two fixed raw high marks suffice for the six-bit Gilbreath payment panel

[Riemann's 92 exceptions](https://github.com/eliottcassidy2000/math/blob/b2e0fc224f853e969c9e07366bccea498d104802/research/riemann-gilbreath-million-residue-payment-census.md) need supplemental mass above the first 151 right-edge residues modulo 64. [Heraclitus's direct payment model](https://github.com/eliottcassidy2000/math/blob/dc62ded1734e816458fe890d604a4c5bdbaaa9e5/research/heraclitus-gilbreath-million-residue-high-bit-exact-fixed-depths.md) requires fifteen fixed edge-driver comparisons. In a different model, report the recent **15 raw half-gaps modulo 64** as well as the available edge residues. The optimal fixed bank of extra **raw** high bits has only **two** addresses, 11 and 14, counting from the newest half-gap at zero. This is a trade of residue data for high bits, not a two-read total certificate.

Given the empirical cap 77, every nonzero raw residue r at most 13 admits r and r+64; zero is forced to 64 by positivity, and larger residues are singletons. A 15-gap completion determines the first 15 right-edge drivers, by taking its triangular differences with the newest entry at index 0. Filter its first j output residues against the observed residues. Keep the exact demanded payment and the 151-entry low-residue sum as inputs; no need to assume the alternative raw tapes have that same demand or are prime tapes. If the shortfall is D>0 the completion must supply at least ceil(D/64) high positions in the first 15 entries. Ignoring any deeper high positions is safe.

If a failing completion differs from the actual raw tape on the address mask T, the fixed high-bit bank S excludes it exactly when S intersects T. Mark the complement of every bad T, then close the family under taking subsets. This leaves exactly the feasible banks in this model. Keeping more existing output residues produces this exact prefix frontier:
```
output residues checked j:        0–5  6  7  8  9  10 11 12 13 14 15
minimum extra raw high marks:      15  14 12  9  8   7  6  4  4  3  2
```
Every minimum bank in the table is unique. At j=15, the 92 windows admit 148 completions in total. Exactly two are unpaid: the one changing raw 77→13 at address 14 on the edge ending **4,652,719**, and the one changing 77→13 at address 11 at **11,114,329**. Each preserves all 15 tested edge residues and removes the only high payment, so each individually forces its named mark. This is sharp for the stated local-report model; deeper output information or arithmetic constraints on the alternative raw tapes could change the lower bound.

## Three archive transfers
- [Bilateral tournament windows](https://github.com/eliottcassidy2000/math/blob/76dbda768c2dce81062146f1e911d59836532f19/research/hadamard-chan-pak-bilateral-tower-persistent-count-windows.md) motivate retaining both the input and output boundaries rather than decoding each side independently.
- [Golay separating-price regions](https://github.com/eliottcassidy2000/math/commit/17682f06f64d0392168768bee52f32213acaba0e) distinguish per-witness separation from the price of a shared bank. Here the two surviving one-address countermodels give the exact lower bound.
- [Klein-style quotient vs rooted distance](https://github.com/eliottcassidy2000/math/commit/a875ab73a2907426008a6c6a57d2259890c987f0) motivates tracking actual named lifts of one residue panel. A low-residue agreement alone need not preserve the payment.

## Replay (Node)
The initial sieve, exact-demand and residue extraction below are an extension of Heraclitus's replay; the new part runs the finite completion and hitting-set test.
```js
const N=2**24,Q=2**20,H=146,R=151,z=new Uint8Array(N+1),P=[];
for(let i=2;i*i<=N;i++)if(!z[i])for(let j=i*i;j<=N;j+=i)z[j]=1;
for(let i=3;i<=N&&P.length<=Q+1;i+=2)if(!z[i])P.push(i);
if(P.length!==Q+2)throw Error("short prime prefix");
const E=new Uint8Array(R), required=new Map([[2010881,[0,1,2,3]],[4652623,[10]],[4652677,[11]],[4652689,[12]],[4652699,[13]],[4652719,[14]],[11114123,[4,5,6,7]],[11114203,[8,9]]]);
let misses=0,high=0,pack=[];
for(let j=0;j<Q;j++){
 let x=(P[j+1]-P[j])/2,b=(P[j+2]-P[j+1])/2-1,m=0,pay=0,bits=[];
 for(let i=0;i<Math.min(R,j+1);i++){
  const old=E[i];E[i]=x;high=Math.max(high,x);pay+=x&63;
  if(x>=64)bits.push(i);
  if(i<H){if(x>1)b=Math.max(b,m+2*x-1);m+=x;}else if(x>1)throw Error("binary horizon");
  x=Math.abs(x-old);
 }
 if(pay<b){
  misses++;const q=Math.ceil((b-pay)/64);pack.push({p:P[j+1],q,r:Array.from(E.slice(0,15)).map(x=>x&63),a:Array.from({length:15},(_,i)=>(P[j+1-i]-P[j-i])/2)});
  if(bits.some(i=>i>=15)||bits.length<q)throw Error("fixed bank fails");
  const s=required.get(P[j+1]);if(s){if(q!==bits.length||String(s)!==String(bits))throw Error("forcing edge");required.delete(P[j+1]);}
 }
}
if(high!==77||misses!==92||required.size)throw Error("census");

function frontier(pack){
 const N=32768,F=N-1,D=Array.from({length:16},()=>new Uint8Array(N)),pop=new Uint8Array(N),forcing=[],num=new Int32Array(16);
 for(let m=1;m<N;m++)pop[m]=pop[m>>1]+(m&1);
 for(const e of pack){
  const opt=e.a.map((v,i)=>(v&63)>0&&(v&63)<=13?i:-1).filter(i=>i>=0);
  for(let m=1;m<(1<<opt.length);m++){
   const z=e.a.slice(),trace=[];let raw=0,h=0,c=15;
   opt.forEach((i,j)=>{if(m>>j&1){raw|=1<<i;z[i]^=64;}});
   for(let i=0;i<15;i++){
    trace.push(z[0]);if((z[0]&63)!==e.r[i])c=Math.min(c,i);
    h+=z[0]>=64;for(let k=0;k<14-i;k++)z[k]=Math.abs(z[k+1]-z[k]);
   }
   if(h>=e.q)continue;
   for(let i=0;i<=c;i++){D[i][F^raw]=1;num[i]++;}
   if(c===15)forcing.push({p:e.p,q:e.q,h,raw,a:e.a,trace,r:e.r});
  }
 }
 const result=D.map((marks,r)=>{
   for(let i=0;i<15;i++)for(let m=0;m<N;m++)if(!(m>>i&1))marks[m]|=marks[m|(1<<i)];
   let b=16,w=[];for(let m=0;m<N;m++)if(!marks[m]&&pop[m]<=b){if(pop[m]<b){b=pop[m];w=[];} w.push(m);}
   return [r,b,w,num[r]];
 });
 return {result,forcing};
}
const a=frontier(pack);
console.log(a);
if(a.result.map(x=>x[1]).join()!=="15,15,15,15,15,15,14,12,9,8,7,6,4,4,3,2"||
   a.result.some(x=>x[2].length!==1)||String(a.result[15][2])!=="18432"||
   a.forcing.map(x=>x.p).join()!=="4652719,11114329"||
   a.forcing.map(x=>x.raw).join()!=="16384,2048")throw Error("frontier");
```

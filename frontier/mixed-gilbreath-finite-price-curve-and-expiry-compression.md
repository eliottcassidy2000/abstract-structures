# Mixed Gilbreath erasures: exact finite price curve

This implements the [mixed noninterference conditions](https://github.com/eliottcassidy2000/math/commit/eb9c1a6440f68c3086e22fd1e36e65cfc7c3a8a3), with independent finite reconstructions at several parity-bit prices. The [full-length half-price benchmark](https://github.com/eliottcassidy2000/math/commit/c4de3402494085092645433eb42ee562467274bc) uses a longer tape. Here the input is the first **2048** consecutive-prime half-gaps starting at prime 3. Only blocks of length 2–10 with 64-site collars are eligible. Exact erasures may need one supplied parity bit per block; binary readiness needs none. The result proves binary row 64 and all preceding leading checks for the chosen finite tape; the locations and depths of the chosen blocks are verifier metadata.

## A compact state and two distinct costs

For exact-erasure blocks keep the established bitmask for F(t)=max(0,max_I(e_I+min(d_I,t)−a)) at scan position a. Its total number of ones already records *all* exact-erasure expiry: popcount(mask)=F(16)=max(0,max_I(e_I+d_I−a)). A binary-readiness candidate therefore needs this mask to vanish, not a second scalar max over E. For readiness blocks, the latest R block's end and depth suffice: by R–R compatibility, its end is already beyond every earlier R's expiry. This leaves the E mask and the last R's clipped age and expiry. The replay below keeps the redundant exact-erasure expiry as an explicit checkable implementation register.

For price lambda, the optimizer maximizes K−lambda E, where K is the total number of blocks (integer reads saved) and E is the number needing a parity-only bit. Advancing the scan is acyclic. At the same state, for any fixed lambda the higher accumulated score dominates. Alternatively store the upper convex envelope of the affine functions K−lambda E at each state, shifting their intercept/slope on each transition; a deleted line can never be needed after adding the same affine future. This computes all supported prices, not the unsupported Pareto points.

## Independently replayed supported points

The aligned candidate banks contain 6930 exact erasures and 15684 binary-readiness blocks. There were 2,061,252 frontier states over the entire scan, peak 5,257. Every listed schedule was reconstructed from the read sums, minimal admitted roots and exact outside gaps; each single-block alternative was checked on that reconstructed reference. The inherited mixed theorem then certifies all their combinations.

| parity-only bit price | exact erasures E | binary readiness R | saved integer reads K | alternative checks |
|---:|---:|---:|---:|---:|
| 0 | 165 | 36 | 201 | 677 |
| 1/4 | 131 | 70 | 201 | 830 |
| 1/2 | 120 | 76 | 196 | 805 |
| 3/4 | 87 | 90 | 177 | 780 |
| 1 | 45 | 94 | 139 | 641 |

The last row's E blocks are free *in that particular objective*: deleting them leaves a parity-free certificate with 94 saved integer reads, optimal for the stated R-only bank. At quarter-price the maximum integer saving is retained with 34 fewer parity bits than the recovered zero-price schedule. That zero-price schedule is not claimed to minimize parity among its ties.

## Exact JS replay

The first candidate generator follows the [published R-only replay](https://github.com/eliottcassidy2000/math/commit/90277735dce30102347e8a536b784e702093e739), with the tape truncated. The E-only depth check follows the [16-bit erasure replay](https://github.com/eliottcassidy2000/math/commit/8935366f00acd9a0f12076857300215792e8d5ba), using the common collar restriction. These are finite synthetic-completion certificates on actual prime inputs, not universal bounds.

```js
let N=1000000,sieve=new Uint8Array(N+1).fill(1);sieve[0]=sieve[1]=0;
for(let i=2;i*i<=N;i++)if(sieve[i])for(let j=i*i;j<=N;j+=i)sieve[j]=0;
let primes=[];for(let i=3;i<=N;i+=2)if(sieve[i])primes.push(i);
let g=primes.slice(1).map((p,i)=>(p-primes[i])/2).slice(0,2048),n=g.length,D=64;
const step=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
const makeRows=x=>{let r=[x];for(let t=1;t<=D;t++)r.push(step(r[t-1]));return r};
let rows=makeRows(g),L=new Uint8Array(n+1),R=new Uint8Array(n+1);
for(let a=D;a<=n-D;a++)for(let t=0;t<D;t++){if(rows[t][a-t-1]>1)L[a]=t+1;if(rows[t][a]>1)R[a]=t+1}
function firstReady(reference,block,values,minD,maxD){
 let {a,len}=block,e=a+len,v=new Int16Array(len+D+1),w=new Int16Array(len+D+1);
 for(let j=0;j<len;j++)v[j]=values[j];
 for(let d=1;d<=maxD;d++){
  let left=a-d,old=reference[d-1],l=len+d;
  w[0]=Math.abs(v[0]-old[left]);for(let j=1;j<l-1;j++)w[j]=Math.abs(v[j]-v[j-1]);w[l-1]=Math.abs(old[e]-v[l-2]);
  let tmp=v;v=w;w=tmp;
  if(d>=minD){let ok=true;for(let j=0;j<l;j++)if(v[j]>1){ok=false;break}if(ok)return d}
 }return maxD+1
}
let ends=Array.from({length:n+1},()=>[]),num=0;
for(let len=2;len<=10;len++)for(let a=D;a+len+D<=n;a++){
 let lo=-Infinity,hi=Infinity;for(let j=0;j<len;j++)if(j%2)hi=Math.min(hi,g[a+j]-1);else lo=Math.max(lo,1-g[a+j]);if(hi<=lo)continue;
 let e=a+len,c={a,len,lo,hi},d0=Math.max(L[a],R[e],1),ready=d0;
 for(let t=lo;t<=hi;t++){let values=Array.from({length:len},(_,j)=>g[a+j]+(j%2?-t:t));
  ready=Math.max(ready,firstReady(rows,c,values,d0,D));if(ready>D)break
 }
 if(ready<=D){c.d=ready;ends[e].push(c);num++}
}

const ES=16,starts=Array.from({length:n+1},()=>[]);let ec=0;
for(let e=1;e<=n;e++)for(let x of ends[e])starts[x.a].push({...x,type:"R"});
for(let len=2;len<=10;len++)for(let a=D;a+len+D<=n;a++){
 let lo=-Infinity,hi=Infinity;for(let j=0;j<len;j++)if(j%2)hi=Math.min(hi,g[a+j]-1);else lo=Math.max(lo,1-g[a+j]);lo=2*Math.ceil(lo/2);hi=2*Math.floor(hi/2);if(hi<=lo)continue;
 let base=g.slice(a-ES,a+len+ES),multi=[];
 for(let t=lo;t<=hi;t+=2)if(t){let v=base.slice();for(let j=0;j<len;j++)v[ES+j]+=(j%2?-t:t);multi.push(v)}
 for(let d=1;d<=ES;d++){base=step(base);multi=multi.map(step);
  if(multi.every(v=>v.every((x,i)=>x===base[i]))){starts[a].push({a,len,d,lo,hi,type:"E"});ec++;break}
 }
}
function solve(penalty){
 const drop=(x,n)=>{while(n--&&x)x&=x-1;return x};
 const dp=Array.from({length:n+1},()=>new Map);
 const enc=(m,u,v,h)=>m+65536*(u+17*(v+65*h));
 const put=(i,key,val,c,prev)=>{let old=dp[i].get(key);if(!old||old.val<val)dp[i].set(key,{val,p:c?{c,prev}:prev})};
 put(0,enc(0,0,0,64),0,null,null);let peak=0,total=0;
 for(let i=0;i<n;i++){
  const bank=dp[i];peak=Math.max(bank.size,peak);total+=bank.size;
  for(let [key,z] of bank){
   let m=key%65536,x=(key-m)/65536,u=x%17;x=(x-u)/17;let v=x%65,h=(x-v)/65;
   put(i+1,enc(drop(m,1),Math.max(0,u-1),Math.max(0,v-1),Math.min(64,h+1)),z.val,null,z.p);
   for(let c of starts[i]){
    const {d,len,type}=c;if(h<d)continue;let idx;
    if(type==="E"){const low=(1<<d)-1;if(m&low)continue;
     idx=enc(drop(m,len+d)|low,Math.max(d,u-len),Math.max(0,v-len),Math.min(64,h+len));
    }else{if(u||v)continue;idx=enc(0,0,d,0);}
    put(i+len,idx,z.val+100-(type==="E"?penalty:0),c,z.p);
   }
  } dp[i]=null;
 }
 let best={val:-1},sel=[];for(let z of dp[n].values())if(z.val>best.val)best=z;for(let p=best.p;p;p=p.prev)sel.push(p.c);sel.reverse();
 let rep=g.slice();
 for(let i=0;i<sel.length;i++){let c=sel[i];for(let j=0;j<i;j++){let b=sel[j],g=c.a-b.a-b.len;
 const d=c.type==="E"?(b.type==="E"?Math.min(c.d,b.d):c.d):(b.type==="E"?b.d:Math.max(c.d,b.d));
 if(g<d)throw Error("pair")}
 for(let j=0;j<c.len;j++)rep[c.a+j]+=(j%2?-1:1)*c.lo;
 }
 const ref=makeRows(rep);if(ref.some(x=>x[0]>1)||ref[D].some(x=>x>1))throw Error("ref");
 let checks=0;
 for(let c of sel){
 const {a,len,d,lo,hi,type}=c,e=a+len;
 if(type==="R"){
  for(let t=d;t<D;t++)if(ref[t][a-t-1]>1||ref[t][e]>1)throw Error("R exterior");
  for(let t=0;t<=hi-lo;t++){
   let vals=Array.from({length:len},(_,j)=>rep[a+j]+(j%2?-t:t));
   if(firstReady(ref,c,vals,d,d)>d)throw Error("R readiness");checks++;
  }
 }else{
  let base=rep.slice(a-d,e+d);
  for(let t=0;t<d;t++)base=step(base);
  for(let t=0;t<=hi-lo;t+=2){
   let alt=rep.slice(a-d,e+d);for(let j=0;j<len;j++)alt[d+j]+=(j%2?-t:t);
   for(let k=0;k<d;k++)alt=step(alt);
   if(alt.some((x,k)=>x!==base[k]))throw Error("E erase");checks++;
  }
 }
 }
 return {penalty,peak,total,checks,blocks:sel.length,E:sel.filter(x=>x.type==="E").length,R:sel.filter(x=>x.type==="R").length,gaps:sel.reduce((s,x)=>s+x.len,0),objective:best.val};
}
console.log({n,num,ec}); for(let p of [0,25,50,75,100])console.log(solve(p));
```

## Archival checks

- [July biprime first-collision Pareto frontier](https://github.com/eliottcassidy2000/math/blob/7c61cca29810860fe93bab4a1bd189bec0e9fc31/01-canon/theorems/THM-2313-biprime-pareto-collision-frontier-and-91-unit-current-shell.md): two independent resources can leave mixed interior corners. Here keeping just the integer-read maximum loses the distinction between parity prices.
- [March odd-cycle crossover replay](https://github.com/eliottcassidy2000/math/blob/9464ed4a35665920dad0c4536a343dd6aef54b09/05-knowledge/results/crossover_mechanism.out): its weighted count changes as different combinatorial contributions are amplified. The analogy here is the exact change of optimizer as a bit becomes expensive, not an identification of the feasible packings.
- [Weighted two-place Collatz source trees](https://github.com/eliottcassidy2000/math/blob/edabbbfca5d95c7714f9eb2cc94a3fd511fe130d/research/gauss-collatz-automatic-two-place-maximum-spanning-tree-subspace-test.md): optimize on actual named states before collapsing them to height alone. Here an expiry mask retains enough named information for a real selected family rather than merely predicting a saving.

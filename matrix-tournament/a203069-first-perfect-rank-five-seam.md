# First perfect rank-five odd-composite seam

A parity-crossing XOR kernel is perfect when every opposite-parity pair in each coset has odd composite sum. Use the labels 1,…,q, with x representing label x+1, and use their order in the restriction of [A203069](https://oeis.org/A203069). This is an extension of the [rank-four census](https://github.com/eliottcassidy2000/math/commit/20b9483509f7f8b5885380e2a4ac7c7ecc29739e) and the [actual-step distinction](https://github.com/eliottcassidy2000/math/commit/8596c6b3314f4483339e847cdcc84b52a293aef3). Neither the 64-row optimum of 224 repairs nor a universal greedy-displacement bound is needed for the finite census.

**The first rank-five perfect kernel occurs at q=2²¹=2,097,152. There are exactly two.**

| Odd affine origin | Even direction basis | Natural bandwidth | Restricted-order bandwidth | Actual, unfiltered greedy steps |
|---:|:---|---:|---:|---:|
| 2,095,231 | 160, 256, 512, 1024 | 2,097,119 | **2,097,120** | 0 |
| 1,851,387 | 16388, 32768, 65536, 131072 | 2,097,151 | 2,097,150 | 1 |

The second kernel's one actual step is 1,048,576 → 1,048,577; retaining only labels ≤q must not be allowed to create fictitious successors. The two witnesses require only 46 and 47 distinct composite sums, respectively, despite the large number of repaired pairs.

## Method

Let G be the set of odd d such that every d+2+2a is composite as a runs through submasks of (q−1) XOR d. The odd elements of any rank-r perfect XOR kernel form an affine (r−1)-flat in G; conversely adjoining the direction space gives the unique kernel. The natural bandwidth is the maximum of the odd elements and their even differences, since |(x XOR d)−x|≤d with equality at x=0. For positional bandwidth the finite replay runs the greedy sequence until all labels at most q have appeared, then scans those same differences in its restricted order.

Two independent flat enumerations agree at the boundary. The first starts at each least point a and adjoins cosets of the current flat, always using the least remaining point in the target flat. When adding candidate z, reject it if a translate y XOR z XOR a lies outside G or below z. The second builds planes from pairs of parallel lines, and repeatedly joins two different flats with the same direction. Two such flats are disjoint; their union is one affine flat of dimension one higher. Deduplicating the result removes only multiple equal outputs.

| n | Good odd shifts | Rank-three perfect | Rank-four perfect | Rank-five perfect |
|---:|---:|---:|---:|---:|
| 13 | 56 | 331 | 0 | 0 |
| 14 | 83 | 882 | 3 | 0 |
| 15 | 106 | 1643 | 6 | 0 |
| 16 | 167 | 5377 | 21 | 0 |
| 17 | 231 | 10985 | 38 | 0 |
| 18 | 339 | 35900 | 276 | 0 |
| 19 | 467 | 75176 | 584 | 0 |
| 20 | 637 | 163332 | 1172 | 0 |
| 21 | 913 | 402781 | 3155 | 2 |

The same replay returns no rank five for n≤12 and no rank six through n=21. It does not imply a general optimal-width formula in the rank.

## Replay (JavaScript)

The high-width branch can take a minute. The primality and greedy-order tests use small integer arithmetic and include a sieve-bound guard.

```js
function run(n,cut=Infinity){
 let q=2**n,p=new Uint8Array(2*q).fill(1);p[0]=p[1]=0;for(let i=2;i*i<p.length;i++)if(p[i])for(let j=i*i;j<p.length;j+=i)p[j]=0;
 let D=[],has=new Uint8Array(q);
 for(let d=1;d<q;d+=2){let f=q-1^d,a=0;while(!p[d+2+2*a]&&a!==f)a=(a-f)&f;if(!p[d+2+2*a]){D.push(d);has[d]=1;}}
 let cnt=Array(n+1).fill(0),mins=Array(n+1).fill(Infinity),wi=[];
 function visit(F,C,rank){
  cnt[rank]++;let max=0;for(let x of F)if(x>max)max=x;for(let i=1;i<F.length;i++)for(let j=0;j<i;j++)max=Math.max(max,F[i]^F[j]);if(max<mins[rank]){mins[rank]=max;wi[rank]=F.slice().sort((a,b)=>a-b);}
  if(rank>=cut)return;
  for(let i=0;i<C.length;i++){
   const x=C[i],delta=x^F[0],newF=F.concat(F.map(y=>y^delta)),P=[];
   for(let j=i+1;j<C.length;j++){const z=C[j];if(newF.includes(z))continue;const e=z^F[0];let ok=true;for(let y of newF){let t=y^e;if(t<z||!has[t]){ok=false;break;}}if(ok)P.push(z);}
   visit(newF,P,rank+1);
  }
 }
 for(let i=0;i<D.length;i++)visit([D[i]],D.slice(i+1),1);
 return {n,cnt,mins,wi};
}
for(let n=1;n<=21;n++){const {cnt}=run(n,5); if((cnt[5]||0)!==(n===21?2:0))throw Error("rank-five boundary");}
function good(q){let p=new Uint8Array(8*q).fill(1);p[0]=p[1]=0;for(let i=2;i*i<p.length;i++)if(p[i])for(let j=i*i;j<p.length;j+=i)p[j]=0;let G=[];for(let d=1;d<q;d+=2){let f=q-1^d,a=f;while(!p[d+2+2*a]&&a)a=(a-1)&f;if(!p[d+2+2*a])G.push(d);}return [G,p]}
function position(q,p){let u=new Uint8Array(p.length),P=new Int32Array(q).fill(-1);let heads=[2,1],prev=1,k=1;u[1]=1;P[0]=0;
while(k<q){let b=1-(prev&1);while(u[heads[b]])heads[b]+=2;let a=heads[b];while(u[a]||p[prev+a])a+=2;if(prev+a>=p.length)throw Error("grow sieve");u[a]=1;if(a<=q)P[a-1]=k++;prev=a;}return P;}
function bandwidth(F,P){let q=P.length;let ds=[...new Set(F.concat(F.map(x=>x^F[0])))].filter(Boolean);let n=0;for(const d of ds)for(let x=0;x<q;x++)n=Math.max(n,Math.abs(P[x]-P[x^d]));return n;}
const q=2**21,[D,p]=good(q),P=position(q,p);
const a=[2095231,2095327,2095487,2095583,2095743,2095839,2095999,2096095,2096255,2096351,2096511,2096607,2096767,2096863,2097023,2097119];
const b=[1851387,1867775,1884155,1900543,1916923,1933311,1949691,1966079,1982459,1998847,2015227,2031615,2047995,2064383,2080763,2097151];
if(![...a,...b].every(d=>D.includes(d)))throw Error("bad odd shift");
if(bandwidth(a,P)!==2097120||bandwidth(b,P)!==2097150)throw Error("incorrect positional bandwidth");
```

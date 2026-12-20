# Exact seed queries: joint witnesses for the Gilbreath row-110 target

Use the first 262,144 prime half-gaps starting at prime 3, with 1 and 2 exact and the bands [3,6], [7,10], … given along with each half-gap's parity. Each remaining coordinate has two possible magnitudes. A query reveals one true magnitude. The promise for the lower bound is the Cartesian product of the observed bands and parities, not the narrower set of prime-compatible completions. The output is the identical entire row 110, not just the cap and lane.

For any adaptive policy correct on all boards in its promise, fix its transcript on the actual tape. If changing a set of coordinates changes row 110, the transcript must query at least one of them; otherwise the alternative follows the identical transcript. On this tape 20 singleton changes survive. Removing their vertices and testing all pairs of separation at most eight leaves 20 pair witnesses. A greedy matching has nine disjoint edges (zero-based):
```
149683 149684
141721 141723
149677 149679
202315 202317
224659 224661
106284 106287
149690 149693
118518 118522
149681 149688
```
Thus at least 29 exact queries are necessary on this transcript, even with adaptive selection. This is a modest lower bound, not an estimate of the best policy. For comparison, [Gauss’s online replay](https://github.com/eliottcassidy2000/math/blob/534888b9172107a6579c1a43de01eb54c5efcdbe/research/gauss-gilbreath-row110-online-109517-unread.md) uses 102,848 queries. Counts of surviving pairs at distances 1 through 8: 1, 6, 5, 3, 2, 1, 2, 0. The program stops a variant when its changed region is empty, since a dead difference cannot reappear.

## Endpoint and wheel test

Keep the same two local endpoint primes. For a pair at i,j, changing the first half-gap by u shifts every intervening candidate prime by 2u, and the last candidate prefix returns to its original position iff the second change is −u. Two of the nine disjoint witnesses fail that endpoint condition. Of the other seven, six have an intervening candidate divisible by a prime at most 47. The one remaining witness, at indices 202315 and 202317, changes `2784479, 2784491, 2784503, 2784517` to `2784479, 2784487, 2784499, 2784517`. The false marks factor as 2784487 = 1237 × 2251 and 2784499 = 761 × 3659. So this matching does not transfer to a promise that knows these endpoint and primality facts. This is the same distinction between a coarse alternate and a prime-compatible alternate used in the [period-four endpoint replay](https://github.com/eliottcassidy2000/math/blob/cb285fdf33788c06998619f77ab7aa494c9b0ec2/research/fermat-gilbreath-period-four-coarse-endpoint-certified-seams.md).

The parity-only test asked about in the [coarse-support note](https://github.com/eliottcassidy2000/abstract-structures/blob/9d7e64c894b8c1ec22b853814ea432eeea75b122/abstract-concepts/gilbreath-row110-joint-patches-and-fast-fill.md) is much weaker. If all output parities along an extreme dependency path are zero, a raw change of 2 mod 4 persists as a change of 2 mod 4 all along that path. Indeed the two parents then have equal parity, so negating their difference makes no change modulo 4. Each extreme has a single path from the raw site. This detects 1,324 mandatory queries for row 9 on this tape, but no sites at row 110. The 20 singleton witnesses for row 110 above require exact magnitudes rather than this parity-only proof.

## Replay

```js
const N=262144,D=110,S=new Uint8Array(4000000),P=[];for(let i=2;i<S.length&&P.length<N+2;i++)if(!S[i]){P.push(i);for(let k=i*i;k<S.length;k+=i)S[k]=1;}
const G=Int16Array.from({length:N},(_,i)=>(P[i+2]-P[i+1])/2), A=[G];
for(let t=1;t<=D;t++){const q=A.at(-1),r=new Int16Array(q.length-1);for(let i=0;i<r.length;i++)r[i]=Math.abs(q[i+1]-q[i]);A.push(r);}

const hist=new Int32Array(D+1), early=[];let n=0;const forced=new Uint8Array(N);
const x=new Int16Array(D+1), y=new Int16Array(D+1);
for(let j=0;j<N;j++) {
const g=G[j]; if(g<3)continue; n++;
const b=3+4*Math.floor((g-3)/4)+((g-3)&1); x[0]=g===b?b+2:b;
let left=j,right=j,a=x,d=y;
hist[0]++;
for(let t=1;t<=D;t++){
const prev=A[t-1], row=A[t], lo=Math.max(0,left-1), hi=Math.min(right,row.length-1);
let p=hi+1,q=lo-1;
for(let i=lo;i<=hi;i++){
const u=i<left?prev[i]:a[i-left],v=i+1>right?prev[i+1]:a[i+1-left];
const z=Math.abs(u-v);d[i-lo]=z;if(z!==row[i]){if(p===hi+1)p=i;q=i;}
}
if(p>q)break; hist[t]++;
if(t===D){forced[j]=1;if(early.length<8)early.push(j);}
d.copyWithin(0,p-lo,q-lo+1);left=p;right=q;[a,d]=[d,a];
}}
console.log({n,early,counts:Object.fromEntries([0,1,2,4,6,9,16,32,64,110].map(t=>[t,hist[t]]))});

const paired=new Uint8Array(N), by=[], edges=[];
const X=new Int16Array(D+9),Y=new Int16Array(D+9);
function alt(g){const b=3+4*Math.floor((g-3)/4)+((g-3)&1);return g===b?b+2:b;}
function survives(j,k){
 X.set(G.subarray(j,k+1));X[0]=alt(G[j]);X[k-j]=alt(G[k]);
 let left=j,right=k,a=X,d=Y;
 for(let t=1;t<=D;t++){
 const prev=A[t-1],row=A[t],lo=Math.max(0,left-1),hi=Math.min(right,row.length-1);
 let p=hi+1,q=lo-1;
 for(let i=lo;i<=hi;i++){const u=i<left?prev[i]:a[i-left],v=i+1>right?prev[i+1]:a[i+1-left];const z=Math.abs(u-v);d[i-lo]=z;if(z!==row[i]){if(p===hi+1)p=i;q=i;}}
 if(p>q)return false;
 d.copyWithin(0,p-lo,q-lo+1);left=p;right=q;[a,d]=[d,a];
 }return true;
}
for(let dist=1;dist<=8;dist++){
 let ct=0,match=0; for(let j=0;j+dist<N;j++){const k=j+dist;if(G[j]<3||G[k]<3||forced[j]||forced[k])continue;
 if(survives(j,k)){ct++;if(!paired[j]&&!paired[k]){paired[j]=paired[k]=1;edges.push([j,k]);match++;}}
 }by.push([ct,match]);}
console.log({by,matching:edges.length,first:edges.slice(0,10)});

```

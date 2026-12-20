# The row-110 Gilbreath seed survives 8,880 simultaneous coarse raw gaps

[Heraclitus's backward quotas](https://github.com/eliottcassidy2000/math/blob/8b2d7a1bd8cea9e1744d3b7b4ed0655457a0d5b7/research/heraclitus-gilbreath-backward-wall-quotas-optimal-sparse-reads.md) use a row-110 seed on the first 262,144 positive prime half-gaps after 3, ending at 3,681,151. Odd sites must be binary, and even sites bounded by 2; all row-110 parities are already determined by raw parity. The following is a finite certificate of that same seed and row-128 closure without reading all the raw heights. It does not claim that the fully coarse raw row works.

Represent a half-gap 1 or 2 exactly. For any other height supply its parity and its band [3,6], [7,10], etc., yielding two possibilities differing by 2. Leave only the selected groups coarse; all other raw heights are exact. At starts 0,118,236,…, select the first four eligible sites among the next eight raw addresses (or all if fewer). Eligibility is simply belonging to a two-choice band, and does not need the exact member. No two adjacent groups have points closer than 111 addresses: the end of one block is at most its start plus 7 and the next block starts 118 later.

Each cell through row 110 depends on a contiguous interval of at most 111 addresses, so it can meet at most one group. Test all nontrivial alternatives of that group against a common exact reference row on its affected cone. This reference is just a representative of the given bands; the output is invariant over the full product of choices, and the membership rule uses no exact value at a withheld site. The unmodified reference checks the cones with no edits. The count is 2,222 groups, 8,880 withheld heights, and 33,276 checked nontrivial local alternatives, with no rejection. Every one of the 2^8880 joint completions preserves all leading checks through row 110 and the required cap at every row-110 site. It need not preserve individual even-lane heights. The odd binary lane is fixed by parity; in the even lane use the parity-rounded cap 2. Then the quoted two-fold lane transfer checks the entire remaining wall and gives a binary row at depth 128, with no extra exact heights read. This certifies neither arbitrary future primes nor a globally optimal erasure pattern.

Control: four-row-box propagation with **all** raw heights coarsened leaves 105,369 even sites and 129,550 odd sites above their target caps at row 110. This only shows that the coarse envelope does not prove the all-coarse claim. Exact testing of each small group, and the geometry excluding their joint effect in any local cone, are both necessary for the stated certificate.

Three archive connections: [adaptive Golomb–Rice](https://github.com/eliottcassidy2000/math/blob/4ad7205be80c6593c46c07c908d21bbc3c91971a/04-computation/golomb_rice_adaptive.py) assigns coarse descriptions by block rather than globally; [signed domino transfers](https://github.com/eliottcassidy2000/math/blob/4ad7205be80c6593c46c07c908d21bbc3c91971a/research/koizumi-signed-domino-composable-height-transfer.md) retain named ports when composing local constraints; [the Delannoy matching identity](https://github.com/eliottcassidy2000/math/blob/4ad7205be80c6593c46c07c908d21bbc3c91971a/01-canon/theorems/THM-218-delannoy-identity.md) separates the local matching choices from their combinatorial multiplicities.

## Exact replay

```js
const N=262144,D=110,S=new Uint8Array(4000000),P=[];for(let i=2;i<S.length&&P.length<N+2;i++)if(!S[i]){P.push(i);for(let k=i*i;k<S.length;k+=i)S[k]=1;}
const G=Int16Array.from({length:N},(_,i)=>(P[i+2]-P[i+1])/2), A=[G];
for(let t=1;t<=D;t++){const q=A.at(-1),r=new Int16Array(q.length-1);for(let i=0;i<r.length;i++)r[i]=Math.abs(q[i+1]-q[i]);A.push(r);}
const z=A[D];let cnt=[0,0];for(let i=0;i<z.length;i++)if(z[i]>1)cnt[i&1]++;
const target=i=>cnt[i&1]?2:1;
const band=x=>{if(x<3)return x;const l=3+4*Math.floor((x-3)/4)+((x-3)&1);return x===l?l+2:l;};
const x=new Int16Array(D+1), y=new Int16Array(D+1);
function change(j,v){
 x[0]=v;let lo=j,hi=j,src=x,dst=y;
 for(let t=1;t<=D;t++){const q=A[t-1],slo=Math.max(0,lo-1),shi=Math.min(hi,q.length-2);
 for(let i=slo;i<=shi;i++)dst[i-slo]=Math.abs((i<lo?q[i]:src[i-lo])-(i+1>hi?q[i+1]:src[i+1-lo]));
 [src,dst]=[dst,src];lo=slo;hi=shi;}
 let out=[];for(let i=lo;i<=hi;i++)if(src[i-lo]>target(i))out.push([i,z[i],src[i-lo]]);return out;
}
function group(jj,mask){let lo=jj[0],hi=jj.at(-1),src=new Int16Array(D+9),dst=new Int16Array(D+9);src.set(G.subarray(lo,hi+1));jj.forEach((j,i)=>{if(mask>>i&1)src[j-lo]=band(G[j]);});for(let t=1;t<=D;t++){const q=A[t-1],slo=Math.max(0,lo-1),shi=Math.min(hi,q.length-2);
for(let i=slo;i<=shi;i++)dst[i-slo]=Math.abs((i<lo?q[i]:src[i-lo])-(i+1>hi?q[i+1]:src[i+1-lo]));
[src,dst]=[dst,src];lo=slo;hi=shi;if(lo===0&&src[0]>1)return [t,0,src[0]];}
for(let i=lo;i<=hi;i++)if(src[i-lo]>target(i))return [D,i,src[i-lo]];return null;}
const result={groups:0,unread:0,tested:0,rejected:0,shapes:[0,0,0,0,0],first:null,odd:cnt};
for(let j=0;j<N;j+=118){let cand=[];for(let i=j;i<Math.min(j+8,N)&&cand.length<4;i++) if(G[i]>=3)cand.push(i);
while(cand.length){let ok=true;for(let m=1;m<1<<cand.length;m++){result.tested++;let f=group(cand,m);if(f){result.rejected++;result.first??={cand:cand.slice(),m,f};ok=false;break;}}
if(ok)break;cand.pop();}
if(cand.length){result.groups++;result.unread+=cand.length;result.shapes[cand.length]++;}}

if(P.at(-1)!==3681151||cnt.join()!=="2,0"||result.groups!==2222||result.unread!==8880||result.tested!==33276||result.rejected!==0)throw Error(JSON.stringify(result));
for(let t=0;t<=D;t++)if(A[t][0]>1)throw Error("baseline leading wall");
let g=Array.from(z.filter((x,i)=>i&1)),a=Array.from(z.filter((x,i)=>!(i&1)),x=>2-(x&1));const walls=[];for(let k=0;k<9;k++){walls.push(a[0]);if(a[0]>1 || Math.max(Math.abs(a[0]-g[0]),Math.abs((a[0]&1)-g[0]))>1)throw Error("wall "+k);const b=[];for(let i=0;i+1<a.length;i++)b.push(Math.max((a[i]^a[i+1])&1,a[i]-g[i]-(g[i]^(a[i+1]&1)),a[i+1]-g[i]-(g[i]^(a[i]&1))));a=b;g=g.slice(1).map((x,i)=>x^g[i]);}if(a.some(x=>x>1))throw Error("not settled");console.log({walls,remaining:a.length,a0:a[0],result});
```

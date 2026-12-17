# Mixing dyadic pulse widths extends the fault-tolerant prime rectangle

At actual prime 299,993, retain the [opposite-boundary height-7 receipt through 4,331 appends](https://github.com/eliottcassidy2000/math/blob/73e333dfe59b7d69af69f7e95a91a308bcc6aaed/research/fermat-gilbreath-whole-rectangle-height-cooling-opposite-boundary.md). Allow the [named prime-residue substitution metric](https://github.com/eliottcassidy2000/math/blob/f8bca4f8ad2cc0d130ab15ba69a86d9e10458cea/research/fermat-gilbreath-dyadic-prime-phase-folds-fault-tolerant-rectangle.md). Instead of requiring a common pulse-block width, select the earliest *ending* robust block at every height stage. This yields the following finite genuine-prime certificates:

| Allowed phase substitutions | Certified appends | Last prime | Chosen widths (from height 7 down to 2) | Exact distances |
|---:|---:|---:|---|---|
| 1 | 4325 | 354329 | 4,4,4,4,4,4 | 2,2,2,2,2,2 |
| 3 | 4313 | 354209 | 8,8,8,8,16,8 | 4,4,4,4,7,4 |
| 7 | 4305 | 354097 | 32,16,16,16,32,16 | 12,8,8,8,14,8 |
| 15 | 4289 | 353917 | 64,32,32,32,32,64 | 25,16,16,16,16,32 |
| 31 | 4161 | 352327 | 128,64,64,64,64,128 | 48,32,32,32,32,60 |

The seven-error receipt gains 16 appends over the best common width, and the fifteen-error receipt gains 64. To handle seven errors, the six chosen endpoints are 4351, 8671, 12991, 17311, 21663, 25983. The fifteen-error endpoints are 4351, 8671, 12991, 17311, 21631, 25983. In each case the same **global** substitution budget applies; do not add it independently over panels or stages.

## Why the greedy schedule is exact for the mixed-width certificate

At height h, a dyadic block is eligible when its starting index is at least max(previous endpoint,last_h)+D and its exact distance to an all-even block exceeds the budget. It supplies one positive pulse after the required wait; the integer cap guarantee then holds at its ending index. For any available family of eligible blocks, ending earlier can only weaken the next stage's threshold. Inductively the earliest-ending choice is at least as good as the corresponding choice in every feasible schedule. This also works for a bank restricted to any one width, and shows monotonicity in D. It is optimal only for this family of certificates, not for arbitrary nonaligned blocks, integer pulse reads, or the underlying recurrence.

## Replay

The actual integer last-high and opposite-boundary values are the pinned independent receipt above. The following regenerates the prime indices and the parity calculation from an exact sieve and verifies both improvements.

```js
const n=400000, comp=new Uint8Array(n+1), p=[];
for(let i=2;i<=n;i++)if(!comp[i]){
 if(i&1)p.push(i);
 for(let j=i*i;j<=n;j+=i)comp[j]=1;
}
const L=p.indexOf(299993), A=new Uint8Array(1<<Math.ceil(Math.log2(L)));
for(let j=0;j<L;j++)A[j]=((p[L-j]-p[L-j-1])/2)&1;
function X(a){
 for(let b=1;b<a.length;b*=2)for(let j=0;j<a.length;j+=2*b)
  for(let k=0;k<b;k++)a[j+b+k]^=a[j+k];
 return a;
}
X(A);
const C=[];
for(let B=1;B<=L;B*=2)for(let i=0;i+B<=L;i+=B){
 const row=X(A.slice(i,i+B));let c=0,z=0;
 for(let j=0;j<B;j++){c^=row[j];if(j+1<B)z+=c;}
 const dist=Math.min(z+c,B-z+(!c?1:0)-(!c&&(i/B&1)?1:0));
 C.push({i,B,dist,end:i+B-1});
}
C.sort((x,y)=>x.end-y.end||x.B-y.B);
const last=[-1,-1,3,3,0,0,-1,-1];
function finish(D,f,B){
 let end=-1;
 for(let h=7;h>=2;h--){
  const q=Math.max(end,last[h])+D;
  const row=C.find(a=>a.i>=q&&a.dist>f&&(!B||a.B===B));
  if(!row)return false;
  end=row.end;
 }
 return true;
}
for(const [f,D,fixed,Z] of [[7,4305,4289,354097],[15,4289,4225,353917]]){
 if(p[L+D]!==Z||!finish(D,f,0)||finish(D+1,f,0))throw Error("mixed");
 let found=false;
 for(let B=1;B<=L;B*=2){
  if(finish(fixed+1,f,B))throw Error("fixed upper");
  found ||= finish(fixed,f,B);
 }
 if(!found)throw Error("fixed lower");
}
```

This does not protect the named prime indices or integer heights against corruptions, and says nothing yet about indefinite reentry. The missing arithmetic is still a recurring small opposite-boundary cap and a strong-enough pulse repertoire.

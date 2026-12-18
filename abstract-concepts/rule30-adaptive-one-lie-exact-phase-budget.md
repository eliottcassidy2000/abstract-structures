# Rule 30 needs exactly 22 adaptive probes for one unknown wrong reply

At the [single folded Rule 30 pivot −41](rule30-pivot-adaptive-erasure-distinct-phase-probes.md), the worst-case adaptive budget is **22** for recovering one of 131,072 right-edge phases when an adversary can flip at most one answer. All queried offsets on a path are distinct modulo the half-period 65,536. This is the information limit, even without that restriction, and improves the [43-probe fixed construction](rule30-fixed-sparse-fault-tolerant-pivot-decoders.md).

## Lower bound including feedback

Pad an adaptive protocol to k queries if needed. For each true phase the truthful transcript and the k transcripts from one wrong reply at a specified query index are all distinct: two choices first differ at the earlier of their flipped positions, before any change of query path due to the lie. Transcripts for different true phases must be disjoint. Thus 131072(k+1)≤2^k. At k=21 the left side is 2883584 while the right side is 2097152.

## One-lie branch accounting and exact replay

At any node keep disjoint sets A (no lies needed) and B (one lie needed). At remaining budget k their volume is W=(k+1)|A|+|B|. For a proposed query whose positive subset contains a members of A and b of B, the positive child has volume |A|+(k−1)a+b and the negative child has the complementary volume. The reliable future alternatives in B are not assigned a second lie. Choose an allowed shift with each child volume at most 2^(k−1), favoring a near balance, and recurse.

Query offset zero first. The replay handles answer zero with A all phases giving zero and B all phases giving one. The answer-one half has the same tree under translation by half a period and complementing all answers; a flipped bit stays a flipped bit under that change. The verifier checks both children of every chosen query in the answer-zero half and halts only when their possible target is uniquely determined (or no phase is consistent). It found 1,376,285 internal nodes below the first answer and made 3,958,962 candidate evaluations, with zero backtracking and maximum depth 22. Counts refer to offline preparation, not physical reads.

```js
const N=131072,L=N/2,mask=N-1,w=new Uint8Array(N);let x=1n;
for(let i=0;i<N;i++){w[i]=Number((x>>41n)&1n);x=(x^((x<<1n)|(x<<2n)))&((1n<<43n)-1n);}
for(let i=0;i<L;i++)if(w[i]===w[i+L])throw Error("antiperiod");
let state=236981, checks=0, nodes=0, backtracks=0, dead=null, maxDepth=0;
function rng(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;}
const used=new Uint8Array(L);used[0]=1;
function solve(A,B,k,depth){
 if(A.length+B.length<=1){maxDepth=Math.max(depth,maxDepth);return true;}
 const W=(k+1)*A.length+B.length;
 if(k===0||W>2**k)throw Error("invalid volume");
 const t0=rng()&(L-1),step=(rng()&(L-1))|1, cap=2**(k-1);
 const lower=W-cap, target=W/2, tol=Math.max(.5,Math.floor(W/200));
 const tryLimit=k<=7?128:1024;let s=t0, best=-1, bestDiff=Infinity, attempts=0;
 const tried=new Set();
 function recurse(s){
  const P=[[],[]],Q=[[],[]];for(const a of A){const b=w[(a+s)&mask];P[b].push(a);Q[b^1].push(a);}for(const b of B)Q[w[(b+s)&mask]].push(b);
  used[s]=1;nodes++;const ok=solve(P[0],Q[0],k-1,depth+1)&&solve(P[1],Q[1],k-1,depth+1);used[s]=0;if(!ok)backtracks++;return ok;
 }
 for(let j=0;j<tryLimit;j++,s=(s+step)&(L-1)){
  if(used[s])continue;
  let a=0,b=0;for(let i=0;i<A.length;i++)a+=w[(A[i]+s)&mask];for(let i=0;i<B.length;i++)b+=w[(B[i]+s)&mask];
  const weight=A.length+a*(k-1)+b;checks++;
  if(weight<lower||weight>cap)continue;
  const diff=Math.abs(weight-target);
  if(diff<=tol){tried.add(s);if(recurse(s))return true;if(++attempts>=6)break;}
  else if(diff<bestDiff){bestDiff=diff;best=s;}
 }
 if(best>=0&&!tried.has(best)&&recurse(best))return true;
 if(!dead)dead={k,depth,A:A.slice(0,30),B:B.slice(0,30)};
 return false;
}
const A=[],B=[];for(let i=0;i<N;i++)(w[i]?B:A).push(i);
const ok=solve(A,B,21,1);
if(!ok||checks!==3958962||nodes!==1376285||backtracks!==0||maxDepth!==22)throw Error(JSON.stringify({ok,checks,nodes,backtracks,dead,maxDepth}));
```

The comparable Rule 90 square-wave pivot cannot do this even using every distinct full-period offset adaptively: two adjacent phases disagree on exactly two full-period offset classes, and an adversary can divide the disagreements between them so that both produce the same transcript with one lie each. This is a finite right-edge phase separation, not a claim about the Rule 30 moving center.

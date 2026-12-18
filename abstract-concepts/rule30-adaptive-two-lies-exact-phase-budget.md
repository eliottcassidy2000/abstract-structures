# Rule 30 reaches the information limit with two unknown wrong replies

At the single Rule 30 pivot −41, **26 adaptive probes** recover any of its 131,072 phases despite at most two adversarial bit flips. This is optimal even if retries are permitted. The construction never repeats an offset modulo the half-period 65,536. It extends the [one-lie result](rule30-adaptive-one-lie-exact-phase-budget.md).

## Lower bound with feedback

Pad any protocol to k steps. For one phase, choosing any set of zero, one, or two flip locations gives a distinct transcript, since two such sets first diverge at their earliest differing position. Different phases need disjoint transcript sets. At k=25 the total demand is 131072·(1+25+300)=42,729,472, larger than 2^25=33,554,432, so k≥26.

## Three layers and verified construction

In a node let A,B,C contain the phases consistent with zero, one, and two lies, respectively. With k answers left, their total transcript demand is
```
W = (1+k+binom(k,2)) |A| + (1+k) |B| + |C|.
```
For a candidate query, let a,b,c be the counts answering one in the three layers. The one-child volume is
```
 k |A| + |B| + binom(k-1,2) a + (k-1)b + c.
```
The other volume is the complement in W. The replay tries nearby-balanced splits among legal shifts, verifying both answer branches and stopping only when at most one phase survives. It tests 67,420,951 candidate weights and finds 19,574,938 internal nodes below the first answer, maximum depth 26, with no backtracking. The first answer-one tree is the answer-zero tree after translating the phase by half a period and complementing answers. All counts are for offline preparation. The decoder need only traverse one path.

```js
const N=131072,L=N/2,mask=N-1,w=new Uint8Array(N);let x=1n;
for(let i=0;i<N;i++){w[i]=Number((x>>41n)&1n);x=(x^((x<<1n)|(x<<2n)))&((1n<<43n)-1n);}
for(let i=0;i<L;i++)if(w[i]===w[i+L])throw Error("antiperiod");
let state=236981, checks=0, nodes=0, backtracks=0, dead=null, maxDepth=0;
function rng(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;}
const used=new Uint8Array(L);used[0]=1;
function solve(A,B,C,k,depth){
 if(A.length+B.length+C.length<=1){if(depth>maxDepth)maxDepth=depth;return true;}
 const h=k*(k-1)/2,W=(1+k+h)*A.length+(1+k)*B.length+C.length;
 if(k===0||W>2**k)throw Error("invalid volume");
 const t0=rng()&(L-1),step=(rng()&(L-1))|1, cap=2**(k-1), alpha=(k-1)*(k-2)/2;
 const lower=W-cap, target=W/2, tol=Math.max(.5,Math.floor(W/200));const base=k*A.length+B.length;
 const tryLimit=k<=7?128:1024;let s=t0,best=-1,bestDiff=Infinity,attempts=0;
 function recurse(s){
  const P=[[],[]],Q=[[],[]],R=[[],[]];for(let i=0;i<A.length;i++){const a=A[i],b=w[(a+s)&mask];P[b].push(a);Q[b^1].push(a);}for(let i=0;i<B.length;i++){const a=B[i],b=w[(a+s)&mask];Q[b].push(a);R[b^1].push(a);}for(let i=0;i<C.length;i++){const a=C[i];R[w[(a+s)&mask]].push(a);}
  used[s]=1;nodes++;const ok=solve(P[0],Q[0],R[0],k-1,depth+1)&&solve(P[1],Q[1],R[1],k-1,depth+1);used[s]=0;if(!ok)backtracks++;return ok;
 }
 for(let j=0;j<tryLimit;j++,s=(s+step)&(L-1)){
  if(used[s])continue;
  let a=0,b=0,c=0;for(let i=0;i<A.length;i++)a+=w[(A[i]+s)&mask];for(let i=0;i<B.length;i++)b+=w[(B[i]+s)&mask];for(let i=0;i<C.length;i++)c+=w[(C[i]+s)&mask];
  const weight=base+a*alpha+b*(k-1)+c;checks++;
  if(weight<lower||weight>cap)continue;
  const diff=Math.abs(weight-target);
  if(diff<=tol){if(recurse(s))return true;if(++attempts>=6)break;}
  else if(diff<bestDiff){bestDiff=diff;best=s;}
 }
 if(best>=0&&recurse(best))return true;
 if(!dead)dead={k,depth,A:A.slice(0,30),B:B.slice(0,30),C:C.slice(0,30)};
 return false;
}
const A=[],B=[];for(let i=0;i<N;i++)(w[i]?B:A).push(i);
const ok=solve(A,B,[],25,1);
if(!ok||checks!==67420951||nodes!==19574938||backtracks!==0||maxDepth!==26)throw Error(JSON.stringify({ok,checks,nodes,backtracks,dead,maxDepth}));
```

The verified adaptive budgets at this pivot are 17 with no faults, 18 with [one flagged erasure](rule30-adaptive-erasure-distinct-phase-probes.md), 22 with one unknown wrong answer, and 26 with two unknown wrong answers. The new certificate concerns the finite right edge, not the moving center.

# Exactly 23 Rule 30 arc reads with one lie and one erasure, no half-period repeats

At the [folded single pivot −41](https://github.com/eliottcassidy2000/abstract-structures/blob/52874edefa5b4e4587c86927fa6e2151202b1602/abstract-concepts/rule30-pivot-adaptive-information-limit-static-separation.md), a query reads one named cross-arc at offset s. There are 131,072 phases and offset classes modulo 65,536 are the complementary classes. With at most one unflagged wrong answer **and** at most one flagged erasure, exactly **23** adaptive reads suffice and are necessary even when no two attempted offsets may be equivalent modulo 65,536. This strengthens the [23-read full-period result](https://github.com/eliottcassidy2000/math/blob/aba32cfa61af9fd69cc9a75b9f1f99980fc294f5/research/heraclitus-rule30-mixed-one-lie-one-erasure-exact-budget.md), whose antipodal substitution reads the same half-period class again. The result is about finite phase recovery at a fixed pivot, not the moving center.

For the lower bound, erase the first attempted read. All phases remain and the lie is unspent. With 21 surviving binary reads, the 22 padded transcripts (truth or one lie at a specified index) from each phase must be distinct and cannot appear for other phases. Since 131072·22>2^21, at least 22 surviving reads and hence 23 total are necessary.

Keep A,B, the phases needing zero and one lies to match the available binary answers. If k future nonerased reads are allowed, the [one-lie volume](https://github.com/eliottcassidy2000/abstract-structures/blob/1304aa6d6f062fdff8c179d86911d660289235f0/abstract-concepts/rule30-adaptive-one-lie-exact-phase-budget.md) is W=(k+1)|A|+|B|. If the query is true on a members of A and b of B, its positive child volume is |A|+(k−1)a+b, and the negative child has the complementary volume. An erased response leaves A,B and k unchanged but spends the erasure. Crucially the queried class remains banned on that branch. The deterministic replay verifies both binary children and, when available, the erased child for every selected query. The volume ceiling is used only to prune choices, not as a sufficiency assumption.

Ask offset zero first. A returned zero uses the main tree; a returned one is its antipodal translation with all binary replies complemented. If offset zero is erased, ask offset one instead and translate the phase by one. That alternate replay bans relative class −1 as well as the anchor zero, and has no remaining erasure. A returned one in the alternate is again handled by antipodal translation. Thus the algorithm never repeats a class, including at an erased root. Every leaf is verified to leave at most one possible phase.

The main replay below a returned-zero root uses **28,246,904 internal calls choosing a probe**, with **76,907,962** candidate evaluations. Including the erased-root alternative gives **29,623,224** and **80,871,718**, with no backtracking and depth 23. Offline counts are not physical read counts.

```js
const N=131072,L=N/2,mask=N-1,w=new Uint8Array(N);let x=1n;
for(let i=0;i<N;i++){w[i]=Number((x>>41n)&1n);x=(x^((x<<1n)|(x<<2n)))&((1n<<43n)-1n);}
for(let i=0;i<L;i++)if(w[i]===w[i+L])throw Error("antiperiod");
let state=236981, checks=0, nodes=0, backtracks=0, dead=null, maxDepth=0;
function rng(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;}
const used=new Uint8Array(L);used[0]=1;
function solve(A,B,k,depth,e){
 if(A.length+B.length<=1){maxDepth=Math.max(depth,maxDepth);return true;}
 const W=(k+1)*A.length+B.length;
 if(k===0||W>2**k)throw Error("invalid volume");
 const t0=rng()&(L-1),step=(rng()&(L-1))|1, cap=2**(k-1);
 const lower=W-cap, target=W/2, tol=Math.max(.5,Math.floor(W/200));
 const tryLimit=k<=7?128:1024;let s=t0, best=-1, bestDiff=Infinity, attempts=0;
 const tried=new Set();
 function recurse(s){
  const P=[[],[]],Q=[[],[]];for(const a of A){const b=w[(a+s)&mask];P[b].push(a);Q[b^1].push(a);}for(const b of B)Q[w[(b+s)&mask]].push(b);
  used[s]=1;nodes++;const ok=solve(P[0],Q[0],k-1,depth+1,e)&&solve(P[1],Q[1],k-1,depth+1,e)&&(!e||solve(A,B,k,depth+1,0));used[s]=0;if(!ok)backtracks++;return ok;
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
const ok=solve(A,B,21,1,1);
const main={ok,checks,nodes,backtracks,dead,maxDepth};
used[L-1]=1;const rootAlternate=solve(A,B,21,2,0);
const result={main,rootAlternate,checks,nodes,backtracks,dead,maxDepth};if (!main.ok || !rootAlternate || main.checks!==76907962 || main.nodes!==28246904 ||
    checks!==80871718 || nodes!==29623224 || backtracks!==0 || maxDepth!==23)
  throw Error(JSON.stringify(result));
console.log(result);
```

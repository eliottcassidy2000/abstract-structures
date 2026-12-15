# Five-label ternary seam reads: nine adaptive with one erasure, ten with two

On a labeled five-vertex tournament, a query is one of its 15 cross-duad sums read modulo three. Do not repeat a query. An erased reply has a known location, costs a query, and consumes one unit of the adversary's budget.

| Allowed erasures | Exact adaptive budget | Exact fixed distinct budget |
|---:|---:|---:|
| 0 | 8 | 10 |
| 1 | **9** | 11 |
| 2 | **10** | 15 |
| 3 | impossible | impossible |

The clean adaptive minimum 8 is the [existing exact reconstruction result](https://github.com/eliottcassidy2000/math/blob/ab1ab08b4e09aa81517de3482eeefd44afab7895/research/tournament_mod3_seams_reconstruct_without_exact_upgrade_20261215.md). The fixed prices and full-bank distance 3 are from the [dual-factorization code](https://github.com/eliottcassidy2000/math/blob/40a8c91144ca9fff600e4afa5773847831782f98/research/heraclitus_tournament_ternary_seam_fault_distance_dual_factorizations_20261215.md). At two erasures a fixed bank needs all 15 since any puncture loses a coordinate of some minimum-weight word. For three erasures even adaptation cannot help: choose two distinct boards with difference supported on three replies and erase those seams whenever queried. Their transcripts remain identical. The same argument shows one lie plus one erasure is impossible: erase one of the three, give the first board's answer at one of the others, and the second board's at the other.

## Exact two new upper bounds

The lower bound for t erasures is 8+t by erasing the first t queries. For the upper bounds maintain the set C of surviving binary boards, the unused query set, and the remaining erasures t. A query splits C into three residue classes. If t>0, add a fourth branch keeping C intact but spending an erasure. A state wins iff some unused query wins on every branch. The state finishes when C has size at most one. The prune |C|>3^(d−t), for d remaining reads, is valid because the adversary can spend all remaining erasures immediately. Relabeling is transitive on the 15 seams, so we may start with any fixed first seam. The replay supplies a winning strategy with depth 9 for one erasure and 10 for two. At those depths it inspects respectively 5,206 and 21,594 nonterminal states. This covers strategically placed erasures, not just erasures at the start, and the clean lower bound precludes any smaller budgets. It is separate from [the one-wrong ternary optimum of 12](https://github.com/eliottcassidy2000/math/blob/9d4fa72f6546c4a119771819757bcfb3c2a3ee24/research/tournament_ternary_one_lie_exact_adaptive_twelve_20261215.md).

Replay (binary orientations as a 1,024-bit mask):
```js

function replay(max=11,initial=2){
const E=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)E.push([a,b]);const Q=[];
for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(!E[i].some(x=>E[j].includes(x)))Q.push(E.flatMap(([a,b],k)=>E[i].includes(a)&&E[j].includes(b)||E[j].includes(a)&&E[i].includes(b)?[k]:[]));
const F=Q.map(q=>{const A=[0n,0n,0n];for(let W=0;W<1024;W++)A[q.reduce((a,i)=>a+(W>>i&1),0)%3]|=1n<<BigInt(W);return A;});
const V=(1n<<1024n)-1n;
function count(x){let n=0;while(x){let v=Number(x&0xffffffffn);v-=(v>>>1)&0x55555555;v=(v&0x33333333)+((v>>>2)&0x33333333);n+=((((v+(v>>>4))&0x0f0f0f0f)*0x01010101)>>>24);x>>=32n;}return n;}
let out=[];
for(let D=initial+8;D<=max;D++){
const cache=new Map();let checked=0;
function win(a,m,d,u){
 if(!(a&(a-1n)))return true;if(d<=u||count(a)>3**(d-u))return false;
 const k=a.toString(32)+","+m+","+d+","+u;if(cache.has(k))return cache.get(k);
 checked++;
 const opts=[];
 for(let j=0;j<15;j++)if(!(m>>j&1)){
  const X=F[j].map(x=>a&x),M=Math.max(...X.map(count));if(M<=3**(d-1-u))opts.push([M,j,X]);}
 opts.sort((a,b)=>a[0]-b[0]);
 for(const [_,j,X] of opts){const m2=m|(1<<j);
  if(u&&!win(a,m2,d-1,u-1))continue;
  if(X.every(x=>win(x,m2,d-1,u))){cache.set(k,true);return true;}
 }
 cache.set(k,false);return false;
}
const pass=win(V,1,D-1,initial-1)&&F[0].every(x=>win(x,1,D-1,initial));
out.push([D,checked,pass]);if(pass)break;
}
return out;}

const a=replay(9,1),b=replay(10,2);
if(!a.at(-1)[2]||!b.at(-1)[2])throw Error("strategy");
console.log({a,b});
```

# A single erased block can glue two depth-eight Gilbreath windows

The [six-guard certificate](https://github.com/eliottcassidy2000/math/blob/2bd4d0e0ec92d9e24c268cf4a7de1f6595ffcc22/research/gilbreath-hub-nine-eight-repair-multiplicity-and-incompatible-overlap.md) proves that two eight-return windows, offset by one return, cannot agree on their entire seven-return overlap. It restricts any possible one-block disagreement to one of five marked physical addresses. The [window-deck atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/007e47c226343137ed3ca4033e1863fe5a3f7aca/abstract-concepts/gilbreath-eight-return-window-deck-interior-survival.md) retains the named placement; the new test forgets just one block at a time, with each window still required to pass its full 173-prime depth-eight bank.

| Erased absolute block (1-based) | Aligned skeletons on the other 44 coordinates |
|---:|---:|
| 9 | 4,623,888,384 |
| 14 | 0 |
| 30 | 33,853,459,200 |
| 35 | 0 |
| 40 | 0 |

Thus the minimum overlap Hamming distance is one. A minimizing pair, in the existing 0-based return alphabet, is prefix `37,41,75,0,29,13,13,35` and suffix `38,75,0,29,13,13,35,24`. They differ on the overlap only in absolute block 9. At block 30 an optimal pair also exists; at block 35 it does not, even though block 35 can repair the suffix of some original nine-return words. The two tasks are different.

The count is for projected assignments (including the two unshared exterior returns), not pairs of fillings. Existentially quantify each window independently at the erased block, intersect the two projections, and divide the full-assignment count by the erased alphabet size. The unprojected intersection is empty, so the two possible fills of any surviving projected assignment cannot coincide. The six-guard test guarantees that every other excluded single erasure has zero count even without replaying all 35 positions. Direct checking of all 173 guards for each explicit witness uses offsets rather than decision diagram predicates. This is a wheel statement, not a construction of consecutive prime runs or a proof of Gilbreath.

## Archive connections

- [Mondrian strip friezes](https://github.com/eliottcassidy2000/math/blob/846c2a33107fc5f41438a62e40c69b8668df404d/research/mondrian-frieze-mc3-strip-tetrahedra-sharp-orientation-budget.md): at a one-anchor strip separator the Gram report leaves a reflection. Here a one-block erasure leaves unequal fills and must not be mistaken for a common separator.
- [Baer subplane disjointness](https://github.com/eliottcassidy2000/math/blob/b64f6bfc844ab68cf13337d782aa2bea4ff574b5/05-knowledge/results/baer_srg_check_88.out): equal degrees do not determine the common-neighbor count. Three individually indispensable clash coordinates for the small guard bank still cannot realize a singleton clash in the full bank.
- [Beatty–Pell crossover](https://github.com/eliottcassidy2000/math/blob/57d1d8e6b6ef1501bc5a09d23d9e41095c846e8a/07-reflections/beatty-pell-crossover-word-and-lrc-address-ledgers.md): the visible side token loses a carry. Likewise record the named missing coordinate with the skeleton; a single unsigned “distance one” drops the 9-versus-30 distinction.

## Standalone replay (JavaScript)

```js

function shortest(a,b,H,x0,ps){
 const d=Math.floor((H-b-x0)/a)+1,W=ps.reduce((n,p)=>n*p),N=d*W,ok=new Uint8Array(W);
 const m=(z)=>(z%W+W)%W;for(let r=0;r<W;r++)ok[r]=ps.every(p=>r%p);
 // Solve one parity chart; reversed, negated visits give the twin chart.
 const A=Array.from({length:N},()=>[]),B=Array.from({length:N},()=>[]);
 for(let j=0;j<d;j++)for(let r=0;r<W;r++){
  const x=x0+a*j,e=j%2;if(!ok[m(r-2*x)]||!ok[m(r+2*b*e)]||!ok[m(r+2*x+2*b)])continue;
  for(const k of [j-1,j+1])if(k>=0&&k<d){
   const y=x0+a*k,z=m(r+2*(x+y)+2*b),ee=k%2;
   if(!ok[m(z-2*y)]||!ok[m(z+2*b*ee)]||!ok[m(z+2*y+2*b)])continue;
   const s=j*W+r,t=k*W+z;A[s].push(t);B[t].push(s);
  }
 }
 const order=[],seen=new Uint8Array(N);
 function forest(s){seen[s]=1;for(const u of A[s])if(!seen[u])forest(u);order.push(s);}
 for(let s=0;s<N;s++)if(!seen[s])forest(s);
 const label=new Int32Array(N).fill(-1),comps=[];
 for(let i=order.length-1;i>=0;i--){const s=order[i];if(label[s]>=0)continue;const stack=[s];label[s]=comps.length;for(const u of stack)for(const v of B[u])if(label[v]<0){label[v]=comps.length;stack.push(v);}comps.push(stack);}
 let best=1e9,cert=null,starts=0;const stamp=new Uint32Array(N),dist=new Uint16Array(N),pre=new Int32Array(N),Q=new Int32Array(N);
 for(const C of comps)if(C.length>1)for(const s of C){starts++;
  let qh=0,qt=0;Q[qt++]=s;stamp[s]=starts;dist[s]=0;
  while(qh<qt){const u=Q[qh++],D=dist[u]+1;if(D>=best)break;
   for(const v of A[u])if(label[u]===label[v]){
    if(v===s){best=D;cert=[];let x=u;while(x!==s){cert.push(x);x=pre[x];}cert.push(s);cert.reverse();break;}
    if(stamp[v]!==starts){stamp[v]=starts;dist[v]=D;pre[v]=u;Q[qt++]=v;}
   }
  }
 }
 const j=cert?.map(n=>Math.floor(n/W)),x=j?.map(j=>x0+a*j);
 const gaps=x?.flatMap((y,i)=>j[i]%2?[y+b,y]:[y,y+b]);
 return {A,all:comps,d,W,starts,comps:comps.filter(c=>c.length>1).map(x=>x.length),best:cert?best:null,startsAt:cert?.[0],gaps,advance:gaps?.reduce((s,h)=>s+2*h,0)};
}

const {A,all:components,W}=shortest(15,162,291,9,[7,11,13]);
const C=new Set(components.find(c=>c.length>1)),r=5092,x=u=>9+15*Math.floor(u/W),e=u=>Math.floor(u/W)%2;
const words=[];function go(u,S){for(const t of A[u])if(C.has(t)){if(t===r)words.push(S.slice());else go(t,[...S,t]);}}go(r,[r]);
const marks=words[0].filter(t=>words.every(w=>w.includes(t)));
const blocks=[];
for(let i=0;i<marks.length;i++){
 const choices=new Set;let base=0;
 for(const w of words){
  const l=w.indexOf(marks[i]),h=i+1<marks.length?w.indexOf(marks[i+1]):w.length;
  base=w.slice(0,l).reduce((n,u)=>n+4*x(u)+324,0);choices.add(w.slice(l,h).join(","));
 }
 blocks.push([...choices].map(q=>{let P=base;const O=[P];for(const n of q.split(",").map(Number)){
   O.push(P+2*(x(n)+162*e(n)));P+=4*x(n)+324;O.push(P);
 }return O;}));
}
if(words.length!==108||marks.length!==69||blocks.filter(B=>B.length>1).map(B=>B.length).join()!=="3,3,2,2,3")throw Error("factor");

const O=blocks.reduce((S,B)=>S.flatMap(s=>B.map(x=>Array.from(new Set([...s,...x])))),[[]]);
function gen(m){const all=[],P=[];for(let p=2;p<=180*m+1;p++)if(P.every(q=>p%q)){P.push(p);if(p<17)continue;const R=Array.from({length:p},()=>[]);O.forEach((w,i)=>{const bad=new Uint8Array(p);for(const o of w)bad[(p-o%p)%p]=1;for(let r=0;r<p;r++)if(!bad[r])R[r].push(i);}); const H=R.map((_,r)=>Array.from({length:m},(_,j)=>R[(r+60060*j)%p])).filter(h=>h.every(q=>q.length));if(H.length)all.push({p,H,n:H.reduce((s,h)=>s+h.reduce((z,q)=>z*q.length,1),0)});}return all.sort((a,b)=>a.n-b.n||a.p-b.p);}
function solve(m){
const D=Array.from({length:5*m},(_,i)=>[3,3,2,2,3][i%5]);
const qs=O.map((_,n)=>{let v=[];for(const d of [3,2,2,3,3]){v.unshift(n%d);n=Math.floor(n/d);}return v;});
const dict=new Map(),A=[null,null],idx=[D.length,D.length];
function node(i,C){if(C.every(x=>x===C[0]))return C[0];const k=i+":"+C.join();if(dict.has(k))return dict.get(k);const n=A.length;A.push(C);idx.push(i);dict.set(k,n);return n;}
let memo;
function apply(a,b,and){ if(a===b)return a;if(a>b)[a,b]=[b,a];if(a<2)return and?(a===0?0:b):(a===0?b:1);
const k=a+":"+b;if(memo.has(k))return memo.get(k);
const i=Math.min(idx[a],idx[b]);const out=node(i,Array.from({length:D[i]},(_,j)=>apply(idx[a]===i?A[a][j]:a,idx[b]===i?A[b][j]:b,and)));memo.set(k,out);return out;}
const countMemo=new Map;
function count(n,i=0){if(!n)return 0n;if(i===D.length)return 1n;const k=n+":"+i;if(countMemo.has(k))return countMemo.get(k);
const c=idx[n]===i?A[n].reduce((s,x)=>s+count(x,i+1),0n):BigInt(D[i])*count(n,i+1);countMemo.set(k,c);return c;}
let all=gen(8), state=1, trace=[], roots=[]; function build(p,H,off){
let pstate=0;memo=new Map;
for(const h of H){
 let i=40+5*off,v=1;
 for(let j=7;j>=0;j--){
  const W=Array.from({length:5},()=>0);for(const w of h[j])qs[w].forEach((x,k)=>W[k]|=1<<x);
  if(W.reduce((s,x)=>s*((x&1)+((x>>1)&1)+((x>>2)&1)),1)!==h[j].length)throw Error("non-box");
  for(let k=4;k>=0;k--){i--;let mask=W[k];v=node(i,Array.from({length:D[i]},(_,j)=>mask&(1<<j)?v:0));}
 }
 pstate=apply(pstate,v,false);
}
return pstate;}
return {all,build,apply,clear:()=>{memo=new Map},count,idx,A,D,node};
}
const z=solve(9);const B=z.all.flatMap(({p,H})=>[0,1].map(s=>[s,p,z.build(p,H,s)])).filter(a=>a[2]!==1);
const and=(a,b)=>{z.clear();return z.apply(a,b,true)};
const R=[0,1].map(s=>B.filter(x=>x[0]===s).reduce((a,x)=>and(a,x[2]),1));

const dcache=new Map();
function drop(a,i){if(a<2||z.idx[a]>i)return a;const k=a+":"+i;if(dcache.has(k))return dcache.get(k);let b=0;
 if(z.idx[a]===i){for(const x of z.A[a]){z.clear();b=z.apply(b,x,false);}}
 else b=z.node(z.idx[a],z.A[a].map(x=>drop(x,i)));
 dcache.set(k,b);return b;
}
const results=[8,13,29,34,39].map(i=>[i+1,String(z.count(and(drop(R[0],i),drop(R[1],i)))/BigInt(z.D[i]))]);
if(JSON.stringify(results)!=='[[9,"4623888384"],[14,"0"],[30,"33853459200"],[35,"0"],[40,"0"]]')throw Error("counts");
if(and(...R))throw Error("overlap");
for(const w of [[37,41,75,0,29,13,13,35],[38,75,0,29,13,13,35,24]]){
 const S=new Set(w.flatMap((i,j)=>O[i].map(x=>x+60060*j)));
 if(S.size!==1441||z.all.length!==173||z.all.some(({p})=>new Set([...S].map(x=>x%p)).size===p))throw Error("witness");
}
```

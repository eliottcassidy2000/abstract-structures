# Nonmirror prime guards force an empty hub at depth 2,263

The [previous cousin-prime construction](https://github.com/eliottcassidy2000/math/blob/bd055e9a9ed0fa5c25a7882ce918bef426b6b3e6/research/gilbreath-hub-cousin-prime-progression-forces-empty-depths.md) collides at two addresses using mirror prime residues. The mirror requirement is unnecessary. For every integer u ≥ 0, if **60607 + 100100u** and **66643 + 110110u** are prime, the individually permissive hub bank at depth **2263 + 3740u** is empty. At u=0 both numbers are prime, giving the unconditional empty depth **2,263**. Each alone is viable, but their unique phases force opposite alternatives in block 5, at zero-based return **864 + 1430u**.

## Search and proof

In divided endpoint units put M=10010. For any prime congruence p=b mod M with inverse a, sort mandatory offsets by k=a·o mod M, treating the final endpoint as (M,M). Retain residue classes having a unique widest k-gap, of width D from (k,o) to (l,y). Once p>2M this gap uniquely maximizes the actual forbidden-index interval, since any slope advantage of at least one dominates the difference between two bounded offset corrections. At the largest permitted depth m=(Dp+o−y)/M−1 the prime has a single start phase. A prime larger than M forbids at most one distinct endpoint within any one return; all mandatory offsets are avoided, so each return has some available route at that phase.

For optional offset v whose k-index is inside the winning interval, put d=(a·v mod M)−k. Its exact zero-based slot is the affine function
[
j=\frac dD m+\frac{d(M+y-o)+D(o-v-M)}{MD}.
]
Group occurrences by (named block, reduced slope, reduced intercept). Two entries give a permanent collision if their digit sets are disjoint and their depth congruences m ≡ (Db+o−y)/M−1 mod D agree by CRT. This counts identical affine slot laws, not isolated finite crossings, phase ties, multiple-guard obstructions, or arbitrary empty depths.

The exhaustive calculation scans 2,742 unique-widest residue classes and 8,552 grouped slot laws. It finds **19 unordered residue pairs**, comprising 20 matched slot laws. **17** pairs of resulting linear prime forms are admissible; the other two are obstructed modulo 3. For distinct forms only prime factors of the slopes and the prime 2 need testing, since every other prime eliminates at most two types of input residue. Dickson would yield infinitely many empty depths in each of the 17 progressions; primality of the two displayed witnesses is checked directly.

For b=547 and 6583 the depth slopes are 374 and 340; their matching block-5 law is (13m−43)/34. At m=2263 the permitted divided starting residues are 8668 and 5150. A completely direct endpoint scan independently finds that they force different digits at exactly one common named block, namely (864,5). Guard primes here are not primes occurring in a realized gap run.

## Archive connections

- [Runner worldline braid](https://github.com/eliottcassidy2000/math/blob/26f9b781ddb930693e1e902cc3807e28e868cc0a/07-reflections/lrc-spacetime-braids-and-persistence-vineyards-with-a-wild-multitude-s540o.md): the ordered crossing uses both relative slope and meeting time. Here CRT agreement on depth does not suffice if the slot laws differ.
- [Self-converse tournament backbone census](https://github.com/eliottcassidy2000/math/blob/76613231b66a6c262d7e6687ee683c6ac67b3c4d/05-knowledge/results/sc_backbone_s197.out): the restricted marked subgraph is not the full reversal graph. Likewise 19 is scoped to a particular marked collision mechanism, not a count of all holes.
- [Punctured Farey path](https://github.com/eliottcassidy2000/math/blob/794b03896092855ca7877ee3241826627049c538/research/mondrian-prime-marked-square-frontier-farey-fan-oracle.md): retain units after an exact geometric reduction. Here a rational-law match produces two formal linear forms, which still need the independent local-prime admissibility screen.

## Exact standalone replay (JavaScript)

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


const M=10010, mand=[...new Set(blocks.flatMap(B=>B[0].filter(o=>B.every(L=>L.includes(o)))))].map(o=>o/6);
const opts=blocks.filter(B=>B.length>1).map(B=>[...new Set(B.flat())].map(o=>[o/6,B.reduce((m,L,i)=>m+(!L.includes(o)?1<<i:0),0)]).filter(x=>x[1]));
const gcd=(a,b)=>b?gcd(b,a%b):a;
function scan(){const cls=[],rat=(n,d)=>{const g=gcd(Math.abs(n),d);return (n/g)+"/"+(d/g);}, G=new Map();
for(let a=1;a<M;a++)if(gcd(a,M)===1){
 let b=1;while(a*b%M!==1)b++;
 const X=mand.filter(o=>o!==M).map(o=>[a*o%M,o]).sort((x,y)=>x[0]-y[0]);X.push([M,M]);
 const gaps=X.slice(1).map(([l,y],i)=>[l-X[i][0],...X[i],l,y]).sort((x,y)=>y[0]-x[0]);
 if(gaps[0][0]===gaps[1][0])continue;
 const [D,k,o,l,y]=gaps[0], E=(D*b+o-y)/M-1;if(!Number.isInteger(E))throw Error("carry");
 cls.push({a,b,D,E});
 for(let z=0;z<opts.length;z++)for(const [v,s] of opts[z]){const d=a*v%M-k;
  if(d<=0||d>=D)continue;
  const key=[z+1,rat(d,D),rat(d*(M+y-o)+D*(o-v-M),M*D)].join(":");
  if(!G.has(key))G.set(key,[]);G.get(key).push({a,b,D,E,v,s});
 }
}
const P=new Map();
for(const [key,V] of G)for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
 let x=V[i],y=V[j];if(x.b===y.b||x.s&y.s||(x.E-y.E)%gcd(x.D,y.D))continue;
 if(x.b>y.b)[x,y]=[y,x];const k=x.b+":"+y.b;if(!P.has(k))P.set(k,[]);P.get(k).push([key,x,y]);
}
return {num:cls.length,groups:G.size,pairs:[...P.values()]};
}
;const result=scan();if(result.num!==2742||result.groups!==8552||result.pairs.length!==19||result.pairs.flat().length!==20)throw Error("census");
let admissible=0;
for(const V of result.pairs){
 const [,x,y]=V[0],L=x.D*y.D/gcd(x.D,y.D);
 let m=0;while((m-x.E)%x.D||(m-y.E)%y.D)m++;
 const p=x.b+M*(m-x.E)/x.D,q=y.b+M*(m-y.E)/y.D,d=M*L/x.D,e=M*L/y.D;
 const factors=n=>{const f=[];for(let k=2;k*k<=n;k++)if(n%k===0){f.push(k);while(n%k===0)n/=k;}if(n>1)f.push(n);return f;};
 if([...new Set([2,...factors(d),...factors(e)])].every(f=>Array.from({length:f},(_,i)=>i).some(i=>(p+d*i)%f!==0&&(q+e*i)%f!==0)))admissible++;
}
if(admissible!==17)throw Error("admissibility");
function direct(){
const m=2263, sizes=[3,3,2,2,3], out=[];
for(const [p,a] of [[60607,183],[66643,8237]]){
 const X=mand.filter(o=>o!==M).map(o=>[a*o%M,o]).sort((x,y)=>x[0]-y[0]);X.push([M,M]);
 const edges=X.map(([k,o])=>(k*p-o)/M);
 const D=edges.slice(1).map((v,i)=>[v-edges[i],i]).sort((x,y)=>y[0]-x[0]);
 const h=M*(edges[D[0][1]]+1)%p, masks=[];
 for(let j=0;j<m;j++){const R=(h+M*j)%p;const A=blocks.map(B=>B.reduce((t,L,i)=>t+(L.every(x=>(R+x/6)%p)?1<<i:0),0));if(A.includes(0))throw Error("individual");masks.push(A.filter((_,i)=>blocks[i].length>1));}
 out.push({p,h,D:D.slice(0,2),masks});
}
let clash=[];for(let j=0;j<m;j++)for(let k=0;k<5;k++)if(!(out[0].masks[j][k]&out[1].masks[j][k]))clash.push([j,k+1,out[0].masks[j][k],out[1].masks[j][k]]);
return {out:out.map(({p,h,D})=>({p,h,D})),clash};
}
const witness=direct();
if(JSON.stringify(witness.clash)!=="[[864,5,4,1]]"||witness.out.some(x=>x.D[0][0]!==2264||x.D[1][0]>=2264))throw Error("witness");
for(const p of [60607,66643])for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("prime");
```

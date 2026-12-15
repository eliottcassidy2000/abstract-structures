# A literal balanced theta with a sharp leading parallel repair cost

**Proved for one-error verification of a parity tape, not for the integer Gilbreath wall.** The [unrestricted balanced theta benchmark](https://github.com/eliottcassidy2000/math/blob/015928cabe1cf7fa4efcdea79cd44cea2250d588/research/gilbreath-two-audit-unrestricted-balanced-theta-optimum.md) leaves a physical first-panel and repair problem. [Littlewood's splice](https://github.com/eliottcassidy2000/math/blob/4566a43330ddd0c28dbdae397aa038b00cc8f874/research/gilbreath-near-balanced-literal-dyadic-theta-panels.md) and [Kaczynski's twelve-position tile](https://github.com/eliottcassidy2000/math/blob/ef1b3f469ccca5c4dcd9f2930cf275c1fe30ff37/research/gilbreath-balanced-theta-nonwrapping-dyadic-first-panel.md) give independent progress on the panel. Below the two sides use the same geometry: vacancy moves give an **exactly balanced first panel at all powers N≥16**, and a **single physical final batch of ceil((N+1)/6)+O(1)**. Rereads are allowed in the final batch. Thus for N+1 first comparisons the previously unrestricted leading constant 1/6 is attainable by literal nonwrapping dyadic cells.

A stride d=2^j between prime indices gives the difference row with depth d−1 on the half-gap mod-2 tape. Only literal comparisons of this kind are used. The first graph is a theta: three internally disjoint paths with common endpoints. In a failed syndrome the lie is spent and the two other paths determine the affected path. Correcting a proposed bad edge on that path divides its vertices into two prefix sides; a query comparing two vertices of that path is an interval-membership test of the bad edge, up to a known XOR offset. This offset can be computed using one fixed reference correction and does not change the signature count.

## Build the theta by walking one vacancy

Put N=4L and write site (column c,row r) as c+rL with 0≤r≤3. One horizontal step has stride 1, one neighboring vertical step stride L, and a two-row jump stride 2L. In the leftmost column start all three paths at row 1, running respectively to rows 0,1,3 (the last through row 2). Their exit rows are 0,1,3 and the vacancy is 2.

At every interior column move all three paths one column to the right. All but the vacant row are now used. Choose one path to step vertically into the vacant row; its former row becomes the vacancy for the next column. Bounce the vacancy along the edges of the row line 0–1–2–3. Prescribed nonnegative even crossing counts (u₀,u₁,u₂) below can be realized by one excursion from 2 to 1 and back for the 0–1 bounces when needed, then the remaining 1–2 bounces, then the 2–3 bounces. No increment is shared by two paths. During a bounce run exactly one strand alternates one horizontal and one vertical edge; the other strands are straight.

- **L≡2 mod 3.** Use counts ((L−2)/3,(L+4)/3,(L−8)/3), which are nonnegative even and total L−2. The right cap ends all strands at row 1. The three lengths before the added crossings are L+1,L−1,L+3, so the counts make all three equal (4L+1)/3.
- **L≡1 mod 3.** Use (L−4)/3 crossings of each row edge (even, possibly zero). Then use two interior columns for a patch: vacancy 2→0 by a two-row step, followed by 0→1. The upper and middle paths exchange their row order. In the right cap join all paths at row 2. Before the added bounces the lengths of the original strands are L+1,L+2,L+2, so the resulting paths differ by one. At L=4 the patch alone already works.

This traverses all four vertices in each interior column, and the caps share only their named endpoints. There are N+1 edges; the maximum series class size is exactly ceil((N+1)/3).

## A final batch using only physical dyadic comparisons

Along any strand there are a bounded number of straight stretches and alternating zigzags, plus a bounded number of cap or patch edges. Split the contiguous suspect edge positions accordingly. Within a straight stretch take a prefix of length divisible by four. Apply the [length-2/4 interval lemma](https://github.com/eliottcassidy2000/math/blob/0dc86595a4f6d3e378c9fa8e5e6d38067296e469/research/gilbreath-dyadic-interval-banks-nonuniform-rounds.md): its gap matching has connected crossing graph and separates all positions with half as many probes, leaving its last slot at zero signature. Index distances 2 and 4 are physical strides 2 and 4 there.

Within a zigzag take a prefix of length divisible by eight. Split its endpoint indices into even and odd. On each use the same translated length-2/4 matching in the compressed index. In the arm order the interval lengths are now 4 or 8, and their actual site-label distances are 2 or 4: after four arm edges the vertical motion cancels and two horizontal steps remain. Both matchings have connected crossing graph, and corresponding even and odd chords cross because their endpoints differ by one. Their union is connected, hence separates all positions. Indeed equal signatures would mean the cyclic interval of gap indices between the positions is closed under endpoint matching, contradicting connectedness. This again costs exactly half the length and leaves only one zero signature in the prefix.

Banks on different stretches have disjoint interval supports. Only their single zero slots and bounded remainders collide. Reread one original path edge for all but one of these exceptional candidates, in the same final batch. This gives ceil(t/2)+O(1) for a strand of t suspects, with an absolute constant since there are only the fixed number of bounce stages and patches. The unrestricted lower bound ceil((N+1)/6) for the first-panel size N+1 still applies. This is a sharp **leading** cost, not a claim that each finite dyadic panel attains the unrestricted additive constant. At N=128 the elementary implementation uses 29 final comparisons, at N=512 it uses 93; the unrestricted lower bounds are 22 and 86. The [different cubic-panel construction](https://github.com/eliottcassidy2000/math/blob/d1837e78a52bd17d303d2f79b41fef63c04c204f/research/gilbreath-gray-tripod-literal-two-batch-repair.md) optimizes over more initial comparisons; its square-root overhead is a different first-budget regime.

### Further batching: independent packets can be composed

For the *old overlapping audit panel*, the [two-batch optimum](https://github.com/eliottcassidy2000/math/blob/0dc86595a4f6d3e378c9fa8e5e6d38067296e469/research/gilbreath-dyadic-interval-banks-nonuniform-rounds.md) on 2^d contiguous slots scales literally to a block address: replace each slot by S consecutive slots for S a power of two and multiply all query lengths by S. This costs the same and returns the correct block. A terminal dummy, when present, is safe because the sub-bank leaves the last slot's index outside its queries. Run a new independently optimized two-batch packet inside the chosen block. For 2^18 and 2^26 post-audit suspects this gives exact **four-batch costs 46 and 182**, by 23+23 and 91+91. At one fewer read, the best product of four factors 2k (balanced integer k) is respectively 255552<2^18 and 67068000<2^26. The largest-signature branch gives that product lower bound even under adaptivity. This is not the theta's own repair rule.

### Three archive draws

- [Six-cycle Gaussian residual](https://github.com/eliottcassidy2000/math/blob/2433b534fe2852edae79d92ac7f545ff5802d651/05-knowledge/results/tournament_six_cycle_residual_chi_square_gaussian_20261212.md): a low-order read can remove an observable without erasing the hidden mode. Here keep the marked suspect path, rather than treat all branches of a graph with the same counts alike.
- [Unit-distance polygon ladder](https://github.com/eliottcassidy2000/math/blob/78d53e19921b243c39ff7e6770b5d29d8c12ed41/01-canon/theorems/THM-4663-polygon-ladder-of-the-finite-unit-distance-graphs-closed-walks-are-kloosterman-moments-pentagons-level-15-hexagons-level-6.md): an exact theta pattern is more than cycle counts, and the permitted moves matter. Here the path lengths alone do not certify any repair until the physical strides are checked.
- [Figurate reciprocal ladder](https://github.com/eliottcassidy2000/math/blob/03002749c556a00063137c8e81439723694b96f6/01-canon/theorems/THM-1990-the-figurate-reciprocal-ladder-and-the-harmonic-edge.md): a denominator-free reindexing changes which scale is visible. The even/odd compressed endpoint banks are lifted by explicit physical stride identities, not by assuming abstract distances are cells.

## Replay of the constructions

Every named edge, path overlap, balanced length and all possible failed-branch repair signatures are verified through N=1024.

```js
function panel(N){
 const L=N/4,all=[[],[],[]],v=(c,r)=>r*L+c;
 const put=(i,c,...rs)=>all[i].push(...rs.map(r=>v(c,r)));
 put(0,0,1,0);put(1,0,1);put(2,0,1,2,3);
 let pos=[0,1,3],hole=2,c=0;
 function step(row){
  c++;for(let i=0;i<3;i++)put(i,c,pos[i]);
  const i=pos.indexOf(row);if(i<0||![1,2].includes(Math.abs(hole-row)))throw [hole,row];
  put(i,c,hole);pos[i]=hole;hole=row;
 }
 const type=L%3;
 const counts=type===2?[(L-2)/3,(L+4)/3,(L-8)/3]:Array(3).fill((L-4)/3);
 let [x,y,z]=counts;
 if(x){step(1);for(let i=0;i<x/2;i++){step(0);step(1);}step(2);y-=2;}
 for(let i=0;i<y/2;i++){step(1);step(2);}
 for(let i=0;i<z/2;i++){step(3);step(2);}
 if(type===1){step(0);step(1);}
 if(c!==L-2)throw [L,c];
 for(let i=0;i<3;i++){
  const q=pos[i],r=type===1?2:1;put(i,L-1,q);
  if(q!==r)for(let j=q+Math.sign(r-q);j!==r;j+=Math.sign(r-q))put(i,L-1,j);
  if(q!==r)put(i,L-1,r);
 }
 const power=x=>x>0&&(x&(x-1))===0;
 const V=new Set(),E=new Set(),s=all[0][0],t=all[0].at(-1);
 for(const P of all){
  if(P[0]!==s||P.at(-1)!==t||new Set(P).size!==P.length)throw P;
  for(const x of P.slice(1,-1)){if(V.has(x))throw x;V.add(x);}
  for(let i=1;i<P.length;i++){const x=P[i-1],y=P[i],k=[Math.min(x,y),Math.max(x,y)].join();if(E.has(k)||!power(Math.abs(x-y)))throw [x,y];E.add(k);}
 }
 if(V.size!==N-2||E.size!==N+1||Math.max(...all.map(P=>P.length-1))!==Math.ceil((N+1)/3))throw N;
 return all;
}
function pair4(q){
 const P=[],del=new Set();if(q%4||q<4)throw q;
 for(let b=0;b<q-4;b+=4){let x=b+(b/4%2);P.push([x,x+4],[x+2,x+6]);del.add(x);del.add(x+4);}
 for(let b=0;b<q;b+=4)for(const x of [b,b+1])if(!del.has(x))P.push([x,x+2]);return P;
}
function repair(P,L){
 const ne=P.length-1,Q=[],runs=[];
 function long(i,zig){
  let j=i,pr=0,sg=0;
  while(j<ne){
   let d=P[j+1]-P[j],t=d===1?1:Math.abs(d)===L?2:0;
   if(!zig){if(t!==1)break;}
   else {
    if(t===0||t===pr||t===2&&Math.sign(d)===sg)break;
    if(t===2)sg=Math.sign(d);pr=t;
   }
   j++;
  }
  return j-i;
 }
 for(let i=0;i<ne;){
  const S=long(i,false),Z=long(i,true),zig=Z>S,n=Math.max(S,Z,1),base=zig?8:4;
  const q=n-n%base;
  if(q){
   const U=pair4(zig?q/2:q);
   if(!zig)for(const [a,b] of U)Q.push([i+a,i+b]);
   else for(const [a,b] of U)for(const e of [0,1])Q.push([i+2*a+e,i+2*b+e]);
  }
  runs.push([i,n,q,zig]);i+=n;
 }
 const amb=[];for(const [i,n,q] of runs){if(q)amb.push(i+q-1);for(let j=i+q;j<i+n;j++)amb.push(j);}
 for(const i of amb.slice(0,-1))Q.push([i,i+1]);
 const unique=new Set();
 for(let i=0;i<ne;i++)unique.add(Q.map(([x,y])=>+(x<=i&&i<y)).join(""));
 if(unique.size!==ne||Q.some(([x,y])=>{const d=Math.abs(P[y]-P[x]);return !d||(d&(d-1));}))throw [P,runs,Q];
 return [Q.length,runs.length];
}
for(let N=16;N<=1024;N*=2){const P=panel(N);console.log([N,P.map(x=>x.length-1),P.map(x=>repair(x,N/4))]);}
```

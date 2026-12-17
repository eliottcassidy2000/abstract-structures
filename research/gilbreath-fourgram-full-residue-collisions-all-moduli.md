# Two collision families give the minimum span at every reporting modulus

Take positive length-13 half-gap tapes, pin both four-letter ends and the directed four-gram inventory, and require different first failures (depth zero is the input). The tapes must agree at **every** slot modulo a prescribed positive integer M. Admissibility is the odd-prime wheel, with either independent starts or a common start at every prime. This completes the sharp-span calculation beyond [the mod-five classification](https://github.com/eliottcassidy2000/math/blob/21f6363aec4799d38da54221c831babc817c7c6b/research/gilbreath-sharp-fourgram-complete-mod-five-collisions-and-minimum-span.md). No consecutive-prime realization is asserted.

## Closed algorithm, uniformly in M

For M=1,2,3,6 the exact shortest physical spans are:

| M | Separate starts | Common start |
|---:|---:|---:|
| 1 | 182 | 182 |
| 2 | 186 | 186 |
| 3 | 182 | 192 |
| 6 | 192 | 192 |

For every other M take the minimum from the following two families, omitting the second when unavailable. Both have the displayed first-failure depths for every permissible y,z.

**A (depths 6 and 4):**
```
1 2 4 8 16 2 4 8 y  2 4 8 z
1 2 4 8 y  2 4 8 16 2 4 8 z
```
Find the first y=16+kM, k≥1, that is 1 mod 15. Require y mod 7 in {0,2,3,5,6} for separate starts or {0,2,5} for a common start. The smallest z is 1 if y≠2 mod 7; otherwise z=3, except for a common start when y≡2 mod 13, where z=6. The span is 2(59+y+z). This algorithm for A does not require 5|M.

**B (depths 8 and 6):**
```
1 2 4 8 10 8 10 8 y  8 10 8 z
1 2 4 8 10 8 y  8 10 8 10 8 z
```
This is available exactly when gcd(M,35)=1. Find the first y=10+kM, k≥1, that is 4 mod 15. Require y mod 7 in {1,2,5} for separate starts or {2,5} for a common start. The smallest z is 4 if y≠2 mod 7, and 1 otherwise, except for a common start with y≡2 mod 7 and y≡5 mod 11, where z=6. The span is 2(77+y+z).

In either family k runs through at most 105 residues, since the admissibility tests for y only use 15 and 7. Successive allowable y differ by at least 15 and the range of possible tail costs is at most 5, so the first allowed y is optimal within each family. The mod-9 minimum is **200**, common or separate, from B with (y,z)=(19,4); A would predict 242. At modulus 11 the winner depends on the wheel convention: **482** separately (A), **1040** jointly (B). At modulus 18 the winners reverse: **290** separately (B), **512** jointly (A).

## Exhaustiveness

The [first-failure census](https://github.com/eliottcassidy2000/abstract-structures/blob/f77fd5848a60df887ba5abdba9eee85bd3779d50/research/gilbreath-fourgram-ninth-gap-and-full-modular-collisions.md) gives 36 oriented live equality-pattern/prefix cases. Connect two symbolic letters whenever they are read at the same slot in the two tapes; all fixed values in each resulting component must agree modulo M. The gcd of their fixed differences is 2, 6, or 0. The nonzero cases require M∈{1,2,3,6}; every zero case is a specialization of A or B. This is a necessary restriction on the shapes; the wheel tests below supply sufficiency for the resulting families. For the exceptional moduli a common A witness has span 242. Thus an exact scan of the 36 surviving cases with total half-gap sum ≤121 certifies the small table without assuming a global height cutoff.

In A the shared mod-3 and mod-5 screens force y≡1 mod15, and y=1 fails the 7-wheel. The unequal y is consequently >16. The first tape already fails at depth 6, and the second tape of A has depth-four entry y−15. In family B the wheel forces y≡4 mod15; y=4 is blocked by 7, so y≥19. The right-edge sums of the two live prefixes just before y are both 15 (lists 8,2,0,0,0,2,2,1 and 8,2,0,2,2,1). The next fold therefore gives y−15>1. Both families swap closed walks of the directed three-letter state graph, so inventory and pinned ends agree.

For family B, the mod-3 tail forbids z=2, and mod 5 forbids z=3, in their respective residues. Mod 7 forbids z residues {1,5},{4},{1} at y residues 1,2,5, respectively; shared starts disallow y residue 1 entirely. Mod 11 forbids (y,z)=(2,6) in both models and additionally (5,1),(9,10) for shared starts. All primes from 13 onward are automatic (direct local replay through 23; beyond 28 there are fewer sites than residues). Together with y≡10 mod M these make family B impossible when 5|M or 7|M, and CRT supplies a permitted y in every other case. For A the full local table appears in the linked mod-five proof and is rechecked below.

Three archive inputs: [repunit columns](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md) for the difference between a reporting congruence and a local legality test; [the order-six fork](https://github.com/eliottcassidy2000/math/blob/51745718b768251ba66e469ce18752c4057da789/07-reflections/modular-two-three-v4-order-six-fork-codex-20260727.md) for separating equal coarse data from the underlying ordered action; [the triangle degree-to-book identity](https://github.com/eliottcassidy2000/math/blob/203fbbe921ef5aae0e3ec9688469e90e455a1518/05-knowledge/results/cauchy_erdos1033_600_triangle_degree_book_dictionary_20261212.md) for enforcing local constraints on the same marked object rather than combining unrelated favorable outcomes.

## Replay

The shape matching with early prefix pruning follows the linked mod-five proof; the 36-case census follows the linked first-failure proof. The component gcd, second family, local tail optimization, and exceptional cutoff are the extensions.

```js
function perm(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[v,...p]));}

function shape(k,w){
 const idx=Array.from({length:w},(_,i)=>i),H=idx.slice(k,w-k),out=new Map();
 for(const h of perm(H)){
  const B=idx.slice();for(let i=0;i<H.length;i++) B[H[i]]=h[i];
  const D=idx.slice(0,w-k+1).filter(l=>B.slice(l,l+k).some((x,i)=>x!==l+i));
  if(!D.length)continue;
  function step(i,mask,parent){
   if(i===D.length){
    const M=new Map(),A=parent.map(x=>{if(!M.has(x))M.set(x,M.size);return M.get(x);}),C=B.map(j=>A[j]);
    if(A.every((x,i)=>x===C[i]))return;
    out.set(A.join(",")+"|"+C.join(","),[A,C,M.size]);return;
   }
   for(let j=0;j<D.length;j++)if(!(mask&(1<<j))){
    const q=parent.slice();let ok=true;
    for(let t=0;t<k;t++){
      const a=q[D[i]+t],b=q[B[D[j]+t]];
      if(a===b)continue;
      if(a<4&&b<4){ok=false;break;}
      const x=Math.min(a,b),y=Math.max(a,b);
      for(let z=0;z<w;z++)if(q[z]===y)q[z]=x;
    }
    if(ok)step(i+1,mask|(1<<j),q);
   }
  }step(0,0,idx);
 }
 return [...out.values()];
}
function ad(A,B,n,p,x0,joint=true){
 const x=Array(n).fill(-1), all=(1<<p)-1;for(let j=0;j<x0.length;j++){let t=A[j],z=x0[j]; if(x[t]!==-1&&x[t]!==z)return false; x[t]=z;}
 function mask(a){let s=0,m=1;for(const g of a){s=(s+x[g])%p;m|=1<<s;}return m;}
 function walk(i){if(i===n){let a=mask(A),b=mask(B);return joint?(a|b)!==all:a!==all&&b!==all;}
 if(x[i]>=0)return walk(i+1);for(let a=0;a<p;a++){x[i]=a;if(walk(i+1))return true;}x[i]=-1;return false;}
 return walk(0);
}

function ex(a){
 a=a.slice();const tail=[];
 for(let n=a.length;n>0;n--){tail.push(a[n-1]);for(let j=0;j<n-1;j++)a[j]=Math.abs(a[j]-a[j+1]);}
 let x=new Set([1]);
 for(const b of tail.reverse()){const y=new Set;for(const v of x){y.add(b+v);if(b>=v)y.add(b-v);}x=y;}
 return [...x].filter(z=>z>0);
}

const classes=new Map();
for(const v of [6,8]) for(const [a,b,n] of shape(4,13)){
 const front=[1,2,4,v];
 if(![3,5].every(p=>ad(a,b,n,p,front.map(x=>x%p),false))) continue;
 const m=[0,1,2,3];
 function merge(i,max){
  if(i<n){for(let j=0;j<=max+1;j++){m[i]=j;merge(i+1,Math.max(max,j));}return;}
  const A=a.map(i=>m[i]),B=b.map(i=>m[i]),d=A.findIndex((x,i)=>x!==B[i]);
  if(d<0)return;
  const k=[v,A.join(""),B.join("")].join("/");
  if(!classes.has(k)&&[3,5].every(p=>ad(A,B,max+1,p,front.map(x=>x%p),false)))
   classes.set(k,[v,A,B,max+1,d]);
 }
 merge(4,3);
}
const safe={};
for(const v of [6,8]){
 safe[v]={4:[[1,2,4,v]]};
 for(let j=5;j<=9;j++)safe[v][j]=safe[v][j-1].flatMap(p=>ex(p).map(x=>[...p,x]));
}
const masks=new Set(),live=[];let count=0;
for(const [v,A,B,n,d] of classes.values())for(const q of safe[v][d+1]){
 let V=Array(n).fill(null),S=new Map,ok=true;
 for(let i=0;i<q.length;i++){
  let t=A[i],x=q[i];
  if(V[t]!==null&&V[t]!==x||S.has(x)&&S.get(x)!==t){ok=false;break;}
  V[t]=x;S.set(x,t);
 }
 if(!ok||![3,5,7,11,13,17,19,23].every(p=>{
  // ad expects a prefix of assignments; this prefix is contiguous
  // in the canonical first-occurrence ordering of labels.
  let nfix=V.filter(x=>x!==null).length;
  if(V.slice(0,nfix).includes(null))throw Error("non-prefix assignment");
  const vals=V.slice(0,nfix).map(x=>x%p);
  let x=vals.concat(Array(n-nfix).fill(-1));
  const mask=w=>{let s=0,z=1;for(let j of w){s=(s+x[j])%p;z|=1<<s;}return z;};
  function go(i){if(i===n)return mask(A)!==(1<<p)-1&&mask(B)!==(1<<p)-1;
   for(let t=0;t<p;t++){x[i]=t;if(go(i+1))return true;}return false;}
  return go(nfix);
 }))continue;
 ++count;live.push({A,B,V,n});
 masks.add(A.reduce((z,x,i)=>z+(x!==B[i]?1<<(i-4):0),0));
}
if(classes.size!==481||count!==36||[...masks].sort((a,b)=>a-b).join()!=="17,20,24,28,30,31")
 throw Error(JSON.stringify([classes.size,count,[...masks]]));

function mk(a,b,z){return [[1,2,4,8,a,b,b,a,b,b,b,a,z],[1,2,4,8,a,b,b,b,a,b,b,a,z]]}
function depth(w){let t=0;while(w[0]===1){++t;w=w.slice(1).map((x,i)=>Math.abs(x-w[i]));}return t;}
function wheel(A,B,ps){return ps.every(p=>{let S=new Set([0]);for(const w of [A,B]){let q=0;for(let x of w){q=(q+x)%p;S.add(q)}}return S.size<p;});}

const ps=[3,5,7,11,13,17,19,23];
const a=(y,z)=>[[1,2,4,8,16,2,4,8,y,2,4,8,z],[1,2,4,8,y,2,4,8,16,2,4,8,z]];
const b=(y,z)=>[[1,2,4,8,10,8,10,8,y,8,10,8,z],[1,2,4,8,10,8,y,8,10,8,10,8,z]];
const abs=Math.abs, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function exactWheel(A,B,ps,joint){return joint?wheel(A,B,ps):wheel(A,A,ps)&&wheel(B,B,ps);}
for(const {A,B,V,n} of live){
 let C=V.map((_,i)=>i);
 for(let i=0;i<13;i++){let x=C[A[i]],y=C[B[i]];C=C.map(c=>c===y?x:c);}
 let g=0;
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(C[i]===C[j]&&V[i]!==null&&V[j]!==null)g=gcd(g,V[i]-V[j]);
 if(g===2||g===6)continue;
 if(g!==0)throw Error("content");
 const f=V.includes(16)?a:b,m=V.findIndex(x=>x===null),W=V.map((x,i)=>x??i+100);
 if([A.slice(0,12),B.slice(0,12)].map(u=>u.map(i=>W[i]).join()).join("|")!==
    f(W[m],0).map(u=>u.slice(0,12).join()).join("|"))throw Error("third family");
}
for(const joint of [false,true]){
 const allowA=(y,z)=>y%3===1&&y%5===1&&z%3!==2&&z%5!==4&&
 (joint?[0,2,5].includes(y%7)&&!(y%7===2&&z%7===1)&&!(y%7===5&&z%7===3):
  [0,2,3,5,6].includes(y%7)&&!(y%7===2&&z%7===1)&&!(y%7===3&&[3,5].includes(z%7))&&!(y%7===6&&[3,4].includes(z%7)))&&
 (!joint||!([[7,5],[9,4]].some(([u,v])=>y%11===u&&z%11===v)||[[2,3],[5,11],[6,4]].some(([u,v])=>y%13===u&&z%13===v)));
 const allowB=(y,z)=>y%3===1&&y%5===4&&z%3!==2&&z%5!==3&&
 (joint?[2,5].includes(y%7):[1,2,5].includes(y%7))&&
 !(y%7===1&&[1,5].includes(z%7))&&!(y%7===2&&z%7===4)&&!(y%7===5&&z%7===1)&&
 !([[2,6],...(joint?[[5,1],[9,10]]:[])].some(([u,v])=>y%11===u&&z%11===v));
 for(const [f,rule,P] of [[a,allowA,[3,5,7,11,13]],[b,allowB,[3,5,7,11]]]){
  // Check local tables by direct evaluation of every residue pair.
  for(const p of ps)for(let y=0;y<p;y++)for(let z=0;z<p;z++){
   let good;
   if(f===a){
    good=p===3?y===1&&z!==2:p===5?y===1&&z!==4:p===7?
     (joint?[0,2,5].includes(y)&&!(y===2&&z===1)&&!(y===5&&z===3):
     [0,2,3,5,6].includes(y)&&!(y===2&&z===1)&&!(y===3&&[3,5].includes(z))&&!(y===6&&[3,4].includes(z))):
     !joint||!(p===11&&[[7,5],[9,4]].some(([u,v])=>u===y&&v===z)||p===13&&[[2,3],[5,11],[6,4]].some(([u,v])=>u===y&&v===z));
   }else{
    good=p===3?y===1&&z!==2:p===5?y===4&&z!==3:p===7?
     (joint?[2,5].includes(y):[1,2,5].includes(y))&&!(y===1&&[1,5].includes(z))&&!(y===2&&z===4)&&!(y===5&&z===1):
     !(p===11&&[[2,6],...(joint?[[5,1],[9,10]]:[])].some(([u,v])=>u===y&&v===z));
   }
   if(exactWheel(...f(y,z),[p],joint)!==good)throw Error("table "+[p,y,z,joint]);
  }
  const N=P.reduce((x,p)=>x*p,1);
  for(let y=0;y<N;y++)if(y%3===1&&y%5===(f===a?1:4)&&
   (f===a?(joint?[0,2,5]:[0,2,3,5,6]):(joint?[2,5]:[1,2,5])).includes(y%7)){
    const Z=[1,2,3,4,5,6].find(z=>rule(y,z));
    const formula=f===a?(y%7!==2?1:joint&&y%13===2?6:3):
      y%7!==2?4:joint&&y%11===5?6:1;
    if(Z!==formula)throw Error("tail "+[y,joint,Z,formula]);
  }
 }
 const targets=joint?[182,186,192,192]:[182,186,182,192];
 for(const [j,M] of [1,2,3,6].entries()){
  // A finite comparison cap, not an assumption: an A-family witness has span <=242.
  let min=Infinity;
  for(const {A,B,V,n} of live){
   let X=V.slice(),cost=V.map((_,i)=>A.filter(q=>q===i).length);
   function visit(i,sum){
    if(sum>121)return;
    if(i===n){
     if(A.some((q,k)=>(X[q]-X[B[k]])%M))return;
     const x=A.map(q=>X[q]),y=B.map(q=>X[q]);
     if(depth(x)!==depth(y)&&exactWheel(x,y,ps,joint))min=Math.min(min,2*sum);
     return;
    }
    if(V[i]!==null){visit(i+1,sum+cost[i]*V[i]);return;}
    for(let k=1;sum+cost[i]*k<=121;k++)if(!X.includes(k)){
      X[i]=k;visit(i+1,sum+cost[i]*k);X[i]=null;
    }
   }
   visit(0,0);
  }
  if(min!==targets[j])throw Error("small modulus "+[M,joint,min]);
 }
}

```

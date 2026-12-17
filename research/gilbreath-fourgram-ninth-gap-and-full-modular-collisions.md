# The ninth half-gap is a complete addressed read for width-thirteen first failure

**Scope.** Positive integral words of thirteen half-gaps, with both four-letter ends and the directed four-gram multiset pinned. Admissible means the cumulative offsets omit a residue at every odd prime. Competing words may have independent starts for upper bounds; every lower-bound witness below even admits a common start. Depth is zero-based; 13 means no failure in the word. This asks for the first failure, not the whole word or an actual pair of consecutive-prime windows.

## Results

* A clean exact read of gap **9** always determines the first failure. No other single exact gap does.
* A fixed bank with one flagged erasure needs exactly **four exact gaps**, at positions **5, 7, 8, 9**. Even reading the whole word once cannot correct one arbitrary wrong gap.
* A full ordered residue transcript can fail even modulo 5. With the terminal gap 1 the same construction works for every modulus M prime to 7; [Littlewood's terminal-gap-3 variant](https://github.com/eliottcassidy2000/math/blob/1c425be9160bb3de224b1420fe1febba6b72d3cb/research/littlewood-gilbreath-sharp-fourgram-arbitrary-modulus-collision.md) works for all fixed M.
* No fixed comparison between two half-gaps works, even with all three outcomes <, =, >. This recovers the [comparison obstruction](https://github.com/eliottcassidy2000/math/blob/649e26e04f7018fbcbe943f0a75ff92e29bbd917/research/gilbreath-sharp-fourgram-no-universal-comparison-address.md) using the same two witnesses as [Euler's independent reduction](https://github.com/eliottcassidy2000/math/blob/22941764a9ae2eebdcbfc4c055f83e8b8eea30f2/research/gilbreath-width-thirteen-no-universal-signed-gap-comparison.md) (masks 17 and 28 below). It does not rule out a comparison chosen from the record.

## A uniform modular collision

Use the two words
```
1 2 4 8 16 2 4 8 q  2 4 8 1
1 2 4 8 q  2 4 8 16 2 4 8 1
```
This exchanges two four-step returns to the triple (2,4,8), so it preserves the directed inventory. The first word fails at depth 6 independently of q (its first seven gaps are fixed). The second fails at depth 4 for q>16: the right-edge fold above the fifth entry then gives q−15. The exact common-start wheel asks q≡1 mod 3 and mod 5, and q≡0 or 5 mod 7; all other odd primes admit every residue q (finite enumeration below through 23; ≥29 exceeds the 28 combined sites). Thus q=61 is a full mod-5 collision. For arbitrary M prime to 7 take q≡16 mod lcm(M,15), and q≡0 mod 7, then make q>16. The CRT produces infinitely many. This strengthens [Heraclitus's old-bit and mod-6 collision](https://github.com/eliottcassidy2000/math/blob/29f5750e9f4691751343e964c58f7bd55a78960f/research/heraclitus-gilbreath-width-thirteen-five-wheel-bit-collision.md) by using a distinct return pattern.

## Why the ninth address works

If two failure depths differ, the common prefix must stay live; in particular the pinned first four entries must be (1,2,4,6) or (1,2,4,8), by the mod-3 and mod-5 argument in the [sharp width proof](https://github.com/eliottcassidy2000/math/blob/9571c5c540814d028e2030307e8c0887d5bd149b/research/gilbreath-fourgram-sharp-all-prime-admissible-width-thirteen.md). The deck and fixed ends determine the multiset of the five interior entries. Enumerate a permutation of these five positions and a bijection between the changed four-gram windows. Equalities imposed by that bijection give a most-general pattern. Enumerate its coarsenings to get exact equality patterns. Keeping 3 and 5 leaves 481 oriented prefix/pattern combinations.

Orient a differing-depth pair so the later-failing word comes first. It must stay live through the first differing address: if both failed there, the depths would coincide. Starting from the four pinned letters, use right-edge inverse absolute differences to generate every such literal prefix without a height cap. Each inverse step against a fixed entry b sends a desired value y≥0 to b+y and also b−y if nonnegative. Screen the still-free letters modulo 3,5,7,11,13,17,19,23 separately (even allowing two starts). The 36 surviving pattern/prefix cases use exactly the following masks, where bits 0 through 4 designate gaps 5 through 9:

| Mask | Differing gaps | Depths of one common-start witness |
|---|---|---|
| 17 | 5,9 | 6,4 |
| 20 | 7,9 | 8,6 |
| 24 | 8,9 | 13,12 |
| 28 | 7,8,9 | 8,6 |
| 30 | 6,7,8,9 | 7,5 |
| 31 | 5,6,7,8,9 | 6,4 |

All masks contain gap 9. Each occurs for actual integer words with a common wheel (checked below); 17,20,24 force the three companion reads 5,7,8 if a single flagged erasure is allowed. Every mask meets this four-address bank at least twice. A pair at distance two can produce the same received data after changing one entry in each word; even adaptive access to such data is insufficient. All bounds are for the sieve model only.

## Three independent archive transfers

1. [Hadamard row-deck complement](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/RowDeck.tex#L196-L230): classify disagreement inside a fixed card, not across unrelated cards. Here the fibers are pinned decks, and the target is coarser than the word.
2. [Reassociation pentagon](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/QuarterLaw.tex#L207-L223): keep the transported defect addresses; counting constraints alone loses overlaps. Here the three masks of size two force distinct companions to the shared address 9.
3. [Six-bit tournament seam and quotient](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/cauchy_64_tilings_27_paley_four_vertex_catalan_dictionary_20261212.md): retain marked coordinates before quotienting. The mod-M transcript can have zero relative distance even where the integer-address bank has positive relative distance.

## Replay (JavaScript)

The initial shape and inverse-edge routines are from the linked sharp-width proof. The coarsening, literal prefix sieve, witnesses, and CRT wheel replay are the extensions.

```js
function perm(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[v,...p]));}
function shape(k,w){
 const idx=Array.from({length:w},(_,i)=>i),H=idx.slice(k,w-k),out=new Map();
 for(const h of perm(H)){
  const B=idx.slice();for(let i=0;i<H.length;i++)B[H[i]]=h[i];
  const diff=idx.slice(0,w-k+1).filter(l=>B.slice(l,l+k).some((x,i)=>x!==l+i));
  if(!diff.length)continue;
  for(const g of perm(diff)){
   const parent=idx.slice();function root(x){while(x!==parent[x])x=parent[x];return x;}
   for(let i=0;i<diff.length;i++)for(let j=0;j<k;j++)parent[root(diff[i]+j)]=root(B[g[i]+j]);
   const mapping=new Map(),A=idx.map(i=>{const j=root(i);if(!mapping.has(j))mapping.set(j,mapping.size);return mapping.get(j);}),C=B.map(i=>A[i]);
   if(A[0]===A[1]||A.every((x,i)=>x===C[i]))continue;
   const key=A.join(",")+"|"+C.join(",");out.set(key,[A,C,mapping.size]);
  }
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
const masks=new Set();let count=0;
for(const [v,A,B,n,d] of classes.values())for(const q of safe[v][d+1]){
 let V=Array(n).fill(null),S=new Map,ok=true;
 for(let i=0;i<q.length;i++){
  let t=A[i],x=q[i];
  if(V[t]!==null&&V[t]!==x||S.has(x)&&S.get(x)!==t){ok=false;break;}
  V[t]=x;S.set(x,t);
 }
 if(!ok||![3,5,7,11,13,17,19,23].every(p=>{
  // The assigned prefix is contiguous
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
 ++count;
 masks.add(A.reduce((z,x,i)=>z+(x!==B[i]?1<<(i-4):0),0));
}
if(classes.size!==481||count!==36||[...masks].sort((a,b)=>a-b).join()!=="17,20,24,28,30,31")
 throw Error(JSON.stringify([classes.size,count,[...masks]]));

function mk(a,b,z){return [[1,2,4,8,a,b,b,a,b,b,b,a,z],[1,2,4,8,a,b,b,b,a,b,b,a,z]]}
function depth(w){let t=0;while(w[0]===1){++t;w=w.slice(1).map((x,i)=>Math.abs(x-w[i]));}return t;}
function wheel(A,B,ps){return ps.every(p=>{let S=new Set([0]);for(const w of [A,B]){let q=0;for(let x of w){q=(q+x)%p;S.add(q)}}return S.size<p;});}
const rows=[["17",{"a":[1,2,4,8,16,2,4,8,61,2,4,8,1],"b":[1,2,4,8,61,2,4,8,16,2,4,8,1],"depth":[6,4],"sum":121}],["20",{"a":[1,2,4,8,10,8,10,8,19,8,10,8,4],"b":[1,2,4,8,10,8,19,8,10,8,10,8,4],"depth":[8,6],"sum":100}],["24",{"a":[1,2,4,8,6,12,12,12,6,12,12,6,40],"b":[1,2,4,8,6,12,12,6,12,12,12,6,40],"depth":[13,12],"sum":133}],["28",{"a":[1,2,4,8,10,8,10,8,9,10,8,10,3],"b":[1,2,4,8,10,8,9,10,8,10,8,10,3],"depth":[8,6],"sum":91}],["30",{"a":[1,2,4,8,10,8,10,23,4,8,10,23,1],"b":[1,2,4,8,10,23,4,8,10,8,10,23,1],"depth":[7,5],"sum":112}],["31",{"a":[1,2,4,8,16,2,4,8,18,4,8,16,2],"b":[1,2,4,8,18,4,8,16,2,4,8,16,2],"depth":[6,4],"sum":93}]];
const P=[3,5,7,11,13,17,19,23];
const deck=w=>JSON.stringify([w.slice(0,4),w.slice(-4),w.slice(3).map((_,i)=>w.slice(i,i+4).join(",")).sort()]);
for(const [key,{a,b,depth:ds}] of rows){
 const m=a.reduce((z,x,i)=>z+(x!==b[i]?1<<(i-4):0),0);
 if(m!==+key||ds.join()!==[depth(a),depth(b)].join()||depth(a)===depth(b)
    ||deck(a)!==deck(b)||!wheel(a,b,P))throw Error("bad witness");
}
const u=rows.filter(([k])=>k==="17"||k==="28");
for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)
 if(u.every(([k,{a,b}])=>Math.sign(a[i]-a[j])!==Math.sign(b[i]-b[j])))
   throw Error("common sign test");
function family(q){return [[1,2,4,8,16,2,4,8,q,2,4,8,1],[1,2,4,8,q,2,4,8,16,2,4,8,1]];}
for(const p of P){
 const xs=Array.from({length:p},(_,i)=>i).filter(q=>wheel(...family(q),[p]));
 if(xs.join()!==(p===3||p===5?"1":p===7?"0,5":Array.from({length:p},(_,i)=>i).join()))throw Error("family wheel");
}

```

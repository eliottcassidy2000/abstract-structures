# Early physical codes for the full six-bit Gilbreath seam

The target is the full six-bit raw parity word of [Euclid's 64 verified consecutive-prime blocks](https://github.com/eliottcassidy2000/math/blob/a267f7ac60d5a65e07b4861bf785d9eacbeb3841/research/euclid-gilbreath-full-raw-prime-seam-hybrid-faults.md), not the three-bit depth-13 output. Positions 7 through 12 of the twenty-cell base row are unknown, zero-based; other parities are known. Each cell at (d,j) reads a mask of the unknown sites j+a with a a binary submask of d. Subtract the known affine offsets. The fault acts on reports of distinct cells, not on the prime inputs.

## One lie plus one announced erasure

[Heraclitus shows that the global optimum is eleven](https://github.com/eliottcassidy2000/math/blob/cfa0bb9545561123be9882ed52de15bb5a43d24f/research/heraclitus-gilbreath-full-raw-seam-ten-read-early-depth-code.md), and that a fixed optimal bank retaining all six raw cells needs depth five. If we drop compulsory raw cells, **depth three is enough, and sharp for a fixed eleven-read bank**. The following eleven physically distinct reports recover the entire raw parity word **without querying any raw cells**:
```
row 1: 6, 7, 11, 12
row 2: 7, 8, 10, 11
row 3: 6, 8, 9.
```
They have distance four. Exhausting multiplicities of the available linear masks through row three gives **3 mask banks and 320 named-cell banks** of size eleven and distance at least four. They keep between zero and three raw cells, so there is no optimal shallow bank keeping four.

Through row two, every nonconstant read is a singleton or an internal pair. The singleton is an edge to a seventh, grounded vertex, so every cut must have size at least four. This forces at least fourteen edges by the degree sum. Equality would require exactly four edges incident to ground and ten internal edges, but the only available internal edges are the five span-one and four span-two pairs, each once. Thus the depth-two minimum is **15**, attained with the following verified bank:
```
[[1,11],[2,10],[1,10],[2,9],[1,9],[2,8],[1,8],[2,7],[1,7],[0,11],[0,8],[0,12],[1,12],[0,7],[1,6]]
```

## Two lies

The unrestricted fixed-linear budget is exactly **14**, with first stopping row **5**. A physical bank is
```
[[3,9],[3,10],[5,7],[2,10],[5,8],[4,8],[5,6],[2,9],[4,7],[3,6],[1,8],[1,9],[0,8],[0,7]]
```
For the length lower bound, a 12-bit distance-five design violates the Hamming bound 64(1+12+66)>2^12. A 13-bit design must have a word of weight five (otherwise puncturing any coordinate yields a forbidden length-12 design). Project away the support of this word. The image has length 8, dimension 5, and distance at least 3: each nonzero coset has a representative with at most two ones on the removed support, by adding the deleted word if needed. The Hamming bound 32(1+8)>256 rules out that image. This is only a lower bound for fixed linear reports; for adaptive queries it leaves 13 versus 14. For the two-lie depth lower bound, the recurrence below exhausts all 14-read physical banks through depth four.

## Exact replay

```js
function masks(D){
 return Array.from({length:D+1},(_,d)=>[d,Array.from({length:20-d},(_,j)=>{
 let m=0;for(let h=0;h<=d;h++)if((h&d)===h&&7<=j+h&&j+h<=12)m|=1<<(j+h-7);
 return [j,m];}).filter(([,m])=>m)]);
}
const find=function find(rows,D,budget,need){
const par=x=>{let n=0;while(x){x&=x-1;n^=1}return n};
const group=new Map();for(const [d,l] of rows.slice(0,D+1))for(const [j,v] of l){if(!group.has(v))group.set(v,[]);group.get(v).push([d,j])}
const G=[...group].sort((a,b)=>a[1].length-b[1].length||b[0]-a[0]), U=Array.from({length:63},(_,i)=>i+1), W=G.map(([m])=>U.map((w,i)=>par(w&m)?i:-1).filter(i=>i>=0));
const left=G.map(()=>[]);for(let i=G.length-1;i>=0;i--)left[i]=U.map((w,j)=>(left[i+1]?.[j]??0)+par(w&G[i][0])*G[i][1].length);
let v=new Uint8Array(63),pick=[], nodes=0,S=G.map((_,i)=>G.slice(i).reduce((s,x)=>s+x[1].length,0));
const best=[];function f(i,n){
 nodes++;if(n===0){if(v.every(x=>x>=need)){best.push(...pick.flat());return true}return false}
 if(i===G.length||S[i]<n)return false;
 for(let j=0;j<63;j++)if(v[j]+Math.min(n,left[i][j])<need)return false;
 const [,L]=G[i],cap=Math.min(n,L.length);
 for(const x of W[i])v[x]+=cap;
 for(let k=cap;k>=0;k--){
  pick.push(L.slice(0,k));if(f(i+1,n-k))return true;pick.pop();
  if(k)for(const x of W[i])v[x]--;
 }
 return false;
}const ok=f(0,budget);return {D,budget,need,ok,nodes,best};};
const census=function find(rows,D,budget,need){
const par=x=>{let n=0;while(x){x&=x-1;n^=1}return n};
const group=new Map();for(const [d,l] of rows.slice(0,D+1))for(const [j,v] of l){if(!group.has(v))group.set(v,[]);group.get(v).push([d,j])}
const G=[...group].sort((a,b)=>a[1].length-b[1].length||b[0]-a[0]), U=Array.from({length:63},(_,i)=>i+1), W=G.map(([m])=>U.map((w,i)=>par(w&m)?i:-1).filter(i=>i>=0));
const left=G.map(()=>[]);for(let i=G.length-1;i>=0;i--)left[i]=U.map((w,j)=>(left[i+1]?.[j]??0)+par(w&G[i][0])*G[i][1].length);
let v=new Uint8Array(63),pick=[], nodes=0,S=G.map((_,i)=>G.slice(i).reduce((s,x)=>s+x[1].length,0));
const best=[];let classes=0,named=0,maxRaw=0,minRaw=99;function bin(n,k){let v=1;for(let i=1;i<=k;i++)v=v*(n+1-i)/i;return v}function mark(){classes++;named+=pick.reduce((a,q,i)=>a*bin(G[i][1].length,q.length),1);const c=G.map(([,L],i)=>[L.filter(([d])=>d===0).length,pick[i]?.length??0,L.length]);minRaw=Math.min(minRaw,c.reduce((s,[r,k,n])=>s+Math.max(0,k+r-n),0));maxRaw=Math.max(maxRaw,c.reduce((s,[r,k])=>s+Math.min(r,k),0));}function f(i,n){
 nodes++;if(n===0){if(v.every(x=>x>=need)){if(!best.length)best.push(...pick.flat());mark();return false}return false}
 if(i===G.length||S[i]<n)return false;
 for(let j=0;j<63;j++)if(v[j]+Math.min(n,left[i][j])<need)return false;
 const [,L]=G[i],cap=Math.min(n,L.length);
 for(const x of W[i])v[x]+=cap;
 for(let k=cap;k>=0;k--){
  pick.push(L.slice(0,k));if(f(i+1,n-k))return true;pick.pop();
  if(k)for(const x of W[i])v[x]--;
 }
 return false;
}f(0,budget);return {D,budget,need,nodes,best,classes,named,minRaw,maxRaw};};
const D=masks(5),r=census(D,3,11,4);
if(r.classes!==3||r.named!==320||r.minRaw!==0||r.maxRaw!==3||find(D,2,14,4).ok||!find(D,2,15,4).ok||find(D,4,14,5).ok||!find(D,5,14,5).ok)throw Error("budget");
if(!find(D.map(([d,l])=>[d,d?l:[]]),3,11,4).ok)throw Error("zero raw cells");
```

The results concern raw parities in a finite bulk window. They do not determine the integer prime gaps or the leading wall.

## Archive connections

- [May: simplex–cuboid duality in tournament doubling](https://github.com/eliottcassidy2000/math/blob/4e696c02fc2433095ae27afd9e245d004376d7f5/07-reflections/simplex-cuboid-duality.md)
- [August: the all-width high-channel two-star law](https://github.com/eliottcassidy2000/math/blob/d19e5cb9c713ae9bac40fb6cc4a7a38669776c35/01-canon/theorems/THM-3171-global-high-channel-cell90-floor-and-all-width-uniform-two-star-law.md)
- [November: the pinned Laplacian inverse for a Moore grid](https://github.com/eliottcassidy2000/math/blob/5f25eb5be8dea203a931ca2a86efe55937744de5/05-knowledge/results/moore_star_vs_hoffman_singleton_20261124/GRID-INVERSE.md)

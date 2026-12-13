# The 128-row A203069 seam: width 21, then 960 through width 50

The [64-row arithmetic chart](https://github.com/eliottcassidy2000/translations/blob/16937f10c68e78cfa83d2e77f48de8ba7331cd8b/additive-seam/a203069-bandwidth-barrier.md) extends to 128 rows. In the order of occurrence of 1 through 128 in A203069 (then subtract one), the largest consecutive numerical jump is still 11. But the least feasible repair bandwidth is **21**, against **15** in natural order. At every bandwidth from 21 to **50**, the fewest bad edges is **960**. In particular any unrestricted improvement on 960 needs a bad edge spanning at least 51 places in this arithmetic ordering. This is a finite band restriction, not a closure of the [unrestricted 944–960 bracket](./additive-seam-post-optimum-gap-and-128-floor.md).

## Short lower certificates

On an even-size address set with xor zero, the XOR of all the edge evaluators is zero: the coefficient of each row covector is the XOR of the other addresses plus its own address, hence zero. On six such addresses asking for all edges good is inconsistent (15 edges). In the greedy chart, zero-based positions (0,21,42,67,95,123) carry addresses (0,13,42,63,99,123), whose xor is zero. Their minimum separation is 21, ruling out width 20. In natural order, (0,15,30,45,64,124) serve the same role at gap 15. The construction attaining the two required widths is the three-bit pullback with kernel the low-four-bit space: the span of each natural fiber is 15, and the largest greedy span is 21.

## All low-band minimizers

A comparison between addresses x,y is bad when 1 + (L_x+L_y)(x xor y) is 1. Solve the equations requiring every comparison outside the band to be good, project to the affine space of error masks, and enumerate that image. The 28-dimensional homogeneous kernel of the full edge map is not enumerated. Here are the breakpoints; dimensions and counts remain constant between listed breakpoints:
```
first width       21   28  32  35  36  37  48   49   50
image dimension    0    1   2   3   4   5   6   10   17
minimum masks      1    2   4   8  16  31  32   32   34
```
At width 37 the single mask not among the 31 minimizers has 1984 bad edges. Each minimum mask at width at most 50 comes from eight parallel affine four-flats. This follows by enumerating the 11,811 four-spaces in the binary address space and counting their distinct fiber masks: it matches the entire exact minimum count at every breakpoint. Only the finite width-50 claim is made. The [independent rigid-half equality theorem](https://github.com/eliottcassidy2000/math/blob/df579691a2e7b306dc18b9409ca55a99429de0e0/research/heraclitus_additive_seam_64_optimal_masks_rigidity_20261213.md) gives the same eight-flat shape without a bandwidth condition when an optimal 64-row half exists.

The exact bottleneck displacement from the arithmetic chart to *any eight-fiber block order* is **six**, just as at 64. If five positions suffice the old maximum span is at most 15+2·5=25. Only the low-four-bit space meets this necessary condition, and its coset of 0 costs at least six to move into any 16-slot block. Sorting matching endpoints in each block minimizes bottleneck distance by uncrossing. Keeping each coset in its own natural block attains six, with per-group costs (6,1,2,4,1,4,4,1).

## Independent unrestricted obstruction: clique number nine

A below-960 board must have good clique number **at least ten**. Indeed, at most eight gives 960 by Turán. If the maximum is nine, a translated nine-clique spans a nonsingular plus-type eight-space (the quadratic Gauss sum is +16), so its complement is hyperbolic six-dimensional. A vertex bad to just one anchor differs from that anchor by a singular vector in this complement. Two such differences at the same anchor cannot pair to one, since the corresponding vertices would make a ten-clique with the other anchors. Hence there are at most seven at each anchor, or 63 in total. Every nine-clique therefore has at least 2(128−9)−63=175 crossing bad edges.

Remove one such clique. In its 119-vertex remainder, construct a good clique by repeatedly picking a vertex of least global bad degree in the remainder's graph from among currently eligible vertices. Discard it and its currently eligible bad neighbors in a block of size a_i. The picked vertex has global bad degree a_i−1+t_i, with t_i≥0, so twice the remainder's error count is at least Σ a_i(a_i−1+t_i). If the search picks at most eight representatives, the remainder alone already costs 826, giving 1001 in total. Otherwise it picks nine. That second clique has at least 2(119−9)−63=157 bad edges to the rest of the remainder, so Σ t_i≥47. For a=min a_i, the remainder costs at least C(a,2)+Bal(119−a,8)+ceil(47a/2), where Bal is the sum of C(block size,2) for balanced blocks. The minimum over 1≤a≤13 is 836. Either way the full total is at least 1001 (hence 1002 by parity). This excludes one structural branch only.

## Integer replay (JavaScript)

```js
function oddComposite(x){if(x<9||x%2===0)return false;for(let p=3;p*p<=x;p+=2)if(x%p===0)return true;return false;}
function A203069(n){const S=new Set([1]),p=[1];let k=1;const clip=[0];while(clip.length<n){let x=1;while(S.has(x)||!oddComposite(k+x))x++;S.add(x);p.push(x);k=x;if(x<=n)clip.push(x-1);}return clip;}
function solveBand(P,w){
const piv=new Map(),n=P.length,all=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 const g=P[i]^P[j];let row=(BigInt(g)<<BigInt(7*i))^(BigInt(g)<<BigInt(7*j));all.push([row,i,j]);if(j-i<=w)continue;
 let b=1;
 while(row){const p=row&-row;if(!piv.has(p)){piv.set(p,[row,b]);break;}const[o,z]=piv.get(p);row^=o;b^=z;}
 if(!row&&b)return null;
}
const words=[0n],free=[];for(let j=0;j<7*n;j++){const p=1n<<BigInt(j);if(!piv.has(p))free.push(p);}
function parity(x){let p=0;while(x){p^=1;x&=x-1n;}return p;}
const pivs=Array.from(piv).sort((a,b)=>a[0]>b[0]?-1:1);
function lift(w,c){for(const[k,[r,b]]of pivs)if((c*b)^parity(w&r))w|=k;return w;}
const one=lift(0n,1);const bits=x=>all.reduce((s,[v],i)=>s|(BigInt(parity(x&v))<<BigInt(i)),0n);
const nPiv=new Map();
for(const f of free){let v=bits(lift(f,0));while(v){const q=v&-v;if(!nPiv.has(q)){nPiv.set(q,v);break;}v^=nPiv.get(q);}}
return {rank:piv.size,maskDim:nPiv.size,error:bits(one)^((1n<<BigInt(all.length))-1n),basis:[...nPiv.values()],all};}
function spectrum(S){
 const T=Array(254).fill(0),pop=w=>{w-=(w>>>1)&0x55555555;w=(w&0x33333333)+((w>>>2)&0x33333333);return ((((w+(w>>>4))&0x0f0f0f0f)*0x01010101)>>>24);};
 function lanes(x){return Int32Array.from(T,(_,j)=>Number((x>>BigInt(32*j))&0xffffffffn));}
 const v=lanes(S.error),B=S.basis.map(lanes);
 let hw=0;for(const i of v)hw+=pop(i);
 let best=hw,count=1;
 for(let it=1;it<(1<<B.length);it++){
  const row=B[31-Math.clz32(it&-it)];
  for(let j=0;j<row.length;j++)if(row[j]){hw-=pop(v[j]);v[j]^=row[j];hw+=pop(v[j]);}
  if(hw<best){best=hw;count=1;}else if(hw===best)count++;
 }return [best,count];
}
const P=A203069(128), pos=P.map((_,x)=>P.indexOf(x)), N=P.map((_,i)=>i);
if(Math.max(...P.slice(1).map((x,j)=>Math.abs(x-P[j])))!==11)throw Error("jump");
for(const [X,I,g] of [[P,[0,21,42,67,95,123],21],[N,[0,15,30,45,64,124],15]]){
 if(I.reduce((s,i)=>s^X[i],0)||I.slice(1).some((i,j)=>i-I[j]<g))throw Error("certificate");
}
if(solveBand(N,15)?.maskDim!==0)throw Error("natural");
const rows=[[21,0,1],[27,0,1],[28,1,2],[31,1,2],[32,2,4],[34,2,4],
 [35,3,8],[36,4,16],[37,5,31],[47,5,31],[48,6,32],[49,10,32],[50,17,34]];
let K=[[0]];
for(let k=0;k<4;k++){
 const T=new Map;
 for(const A of K)for(let v=1;v<128;v++)if(!A.includes(v)){
  const B=A.concat(A.map(x=>x^v)).sort((x,y)=>x-y); T.set(String(B),B);
 }
 K=[...T.values()];
}
if(K.length!==11811)throw Error("subspace count");
const spans=K.map(A=>{let w=0;for(let x=0;x<128;x++)for(const d of A)w=Math.max(w,Math.abs(pos[x]-pos[x^d]));return w;});
for(const [w,dim,num] of rows){
 const s=solveBand(P,w);
 if(!s||s.maskDim!==dim||String(spectrum(s))!==String([960,num])||spans.filter(x=>x<=w).length!==num)
  throw Error(String([w,s?.maskDim]));
}
if(String(spans.flatMap((w,i)=>w<=25?[K[i]]:[]))!==String(Array.from({length:16},(_,i)=>i)))throw Error("small displacement candidate");
const p=pos.slice(0,16).sort((x,y)=>x-y);
if(Math.min(...Array.from({length:8},(_,b)=>Math.max(...p.map((x,i)=>Math.abs(x-i-16*b)))))!==6)throw Error("displacement lower");
const D=Array.from({length:8},(_,b)=>Math.max(...pos.slice(16*b,16*b+16).sort((x,y)=>x-y).map((x,i)=>Math.abs(x-i-16*b))));
if(String(D)!=="6,1,2,4,1,4,4,1")throw Error("displacement upper");
const s=solveBand(P,37), h={};
for(let m=0;m<32;m++){let v=s.error;for(let j=0;j<5;j++)if(m>>j&1)v^=s.basis[j];const w=v.toString(2).replace(/0/g,"").length;h[w]=(h[w]??0)+1;}
if(h[960]!==31||h[1984]!==1)throw Error("37 spectrum");

```

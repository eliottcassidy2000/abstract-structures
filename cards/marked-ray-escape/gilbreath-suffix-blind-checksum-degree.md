# Minimum degree for the blind suffix-fold checksum

The fixed cap-14 mode-2, depth-44 seven-slot chart has six conflicts for the suffix decision. For one unknown wrong bit and a single retained bit, [four distinct taps are necessary and sufficient](https://github.com/eliottcassidy2000/abstract-structures/blob/b651ec8847b4a7e29f831149d9cb036b8f35ef3d/cards/marked-ray-escape/gilbreath-suffix-decision-blind-bit-and-gap-errors.md). The exact degree refinement is **four taps for cubic, five taps for quadratic**. Compare the [quartic forced for full shape recovery at its tap optimum](https://github.com/eliottcassidy2000/math/blob/e7cec8d9538b7a35f70be660410a063a4b8c2571/research/gilbreath_cap14_blind_wrong_bit_quartic_optimum_20261214.md), in a different trusted window.

* At taps (47,48,62,84), the obvious indicator of the radius-one ball around 1100 is quartic: the ball has five points, so its leading ANF coefficient is odd. A cubic exists because unused received words need not agree with that indicator. In tap order (a,b,c,d) take a+b+ab+c+abc+ad+bd+cd.
* At taps (4,7,84,111,114), in order (a,b,c,d,e), use b+ab+c+ac+bc+bd+cd+e+ae+ce+de. The two sides need not be decoded by a radial error ball indicator on the unused words.

## Exact lower bound via complement types

In the twelve marked endpoint words, each raw tap is a 12-bit column. Coordinate complements and permutations preserve the error balls and polynomial degree. Enumerate multisets of column types up to complement, respecting their actual multiplicities; this is essential because the same physical tap cannot be read twice in the distinct-tap model. For a native pair the Hamming distance must be at least 3; track which pairs have one, two and then three separating taps. There are **2,469** four-tap multisets meeting that necessary condition, and every one has an inconsistent quadratic system. Since the preexisting certificate already excludes three taps of any degree, the lower bounds are sharp.

For each eligible multiset use one binary linear equation per pair and per center-to-error neighbor. The former needs output difference one, the latter zero. Columns are evaluated monomials. Check both explicit witnesses and the exhaustion below. Code expects the same `shapes` and `haz` functions as the [suffix replay](https://github.com/eliottcassidy2000/abstract-structures/blob/08c4e44496c11a8bd1d552f4171dfeeb0ab80a8d/cards/marked-ray-escape/gilbreath-cap14-suffix-hazard-noisy-taps.md).

```js
function degSearch(S,n,k,d,j,w,degree){
 const {G,R,pairs}=haz(S,n,k,d,j);
 const E=pairs.filter(([a,b])=>R[a][0]!==R[b][0]||R[a][1]!==R[b][1]),I=E.flat(),A=I.map(i=>G[i].flatMap(x=>[x&1,x>>1&1,x>>2&1]));
 const C=A[0].map((_,j)=>A.reduce((s,x,i)=>s|(x[j]<<i),0));const D=C.map(x=>((x^(x>>1))&1365));
 const J=new Map;C.forEach((x,i)=>{let y=Math.min(x,4095^x);if(!J.has(y))J.set(y,[]);J.get(y).push(i);});let V=[...J.values()];
 const P=Array.from({length:1<<w},(_,i)=>i).filter(i=>{let c=0;for(;i;i&=i-1)c++;return c>0&&c<=degree});
 const vals=Array.from({length:1<<w},(_,v)=>P.reduce((s,m,i)=>s|(((v&m)===m?1:0)<<i),0));
 function check(T){
  const B=[];function add(x,b){while(x){const j=31-Math.clz32(x);if(B[j]){x^=B[j][0];b^=B[j][1];}else{B[j]=[x,b];return true}}return !b}
  let Y=A.map(x=>T.reduce((s,j,k)=>s|(x[j]<<k),0));
  if(!Y.every((x,i)=>add(vals[x]^vals[Y[i^1]],1)&&T.every((_,j)=>add(vals[x]^vals[x^(1<<j)],0))))return null;
  let x=0;for(let j=0;j<P.length;j++)if(B[j]){let [a,b]=B[j];for(a&=x;a;a&=a-1)b^=1;if(b)x|=1<<j;}return P.filter((p,i)=>x>>i&1);
 }
 let ans=null,eligible=0,classes=0;
 function go(T,lo,a,b,c){
  if(T.length===w){if(c!==1365)return false;eligible++;const m=check(T);if(m){ans={T,m};return true;}return false;}
  if(w-T.length===1&&(a&b)!==1365&&!V.slice(lo).some(P=>(c|(b&D[P[0]]))===1365))return false;
  for(let i=lo;i<V.length;i++){
   const A=V[i],u=T.filter(t=>A.includes(t)).length;if(u===A.length)continue;const j=A[u],z=D[j];
   if(go([...T,j],i,a|z,b|(a&z),c|(b&z)))return true;
  }return false;
 }
 go([],0,0,0,0);return {w,eligible,ans};
}
const S=shapes();
const a=degSearch(S,58,7,44,3,4,2),b=degSearch(S,58,7,44,3,4,3),c=degSearch(S,58,7,44,3,5,2);
if(a.eligible!==2469||a.ans||!b.ans||!c.ans)throw Error('degree/tap budget');
console.log(a,b,c);
```

This is a fixed-suffix result. The unknown error changes the polynomial constraints even once the desired arithmetic output is specified; neither this nor the full-recovery result proves Gilbreath's conjecture.

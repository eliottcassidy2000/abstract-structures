# A one-erasure suffix-fold checksum takes three taps, not eight

Use the deepest 58-label, cap-14 mode-2 chart (width 7, depth 44, offset 3). The trusted coarse block determines the earlier trial set in the suffix-only model. The [six successor conflicts](https://github.com/eliottcassidy2000/abstract-structures/blob/08c4e44496c11a8bd1d552f4171dfeeb0ab80a8d/cards/marked-ray-escape/gilbreath-cap14-suffix-hazard-noisy-taps.md) are the only pairs that need separating for that diagnostic. For comparison, [the mixed-bit linear erasure checksum for full shape recovery](https://github.com/eliottcassidy2000/abstract-structures/blob/c5d1437a59f9510b38494c389069ca6b9bf5cd05/abstract-concepts/gilbreath-mixed-bit-erasure-linear-checksum-eight-taps.md) needs eight taps.

**The suffix decision has exact minimum one tap without erasures, and three distinct taps with one known erasure.** This is true even if arbitrary (not necessarily linear) one-bit checksums are allowed. Here tap 3i+b means bit b of half-gap i, zero based.

Order the six pairs as in the check below. The only tap that differs on all six is **84**, i.e. the low parity bit of half-gap 28. Taps **120** and **139** have masks 50 and 13, whose XOR is 63. Retain tap 84 unless it is erased; if it is, retain the XOR of taps 120 and 139. The masks prove separation of each pair without relying on its state count. If two taps sufficed, either would need to suffice alone when the other was erased. A unary map cannot fix a pair whose tapped bits agree. Since 84 is the only universal tap, two distinct taps do not suffice.

A contrast: the previously certified three second-bit taps (half-gap indices 32,45,54) also tolerate one erasure if both surviving answers reach the decoder. But they do **not** support a standalone one-bit checksum after erasure: every surviving pair of taps gives a triangle in its conflict graph. The triangles in binary word order are (00,10,11), (00,01,11), and (00,01,11), respectively for tap pairs (32,45), (32,54), and (45,54). An erased address is a useful mark only when the remaining read also admits the required compression.

This comparison is suffix-only. [The shared predecessor counterexample](https://github.com/eliottcassidy2000/math/blob/78faee0589e7900dc1eb0452d3b53a432535c10c/research/gilbreath_cap14_suffix_hazard_predecessor_transport_20261214.md) shows that compressing a fixed-suffix diagnostic does not automatically preserve its response at the next concatenation.

Prepend primes and shapes() from the [cap-14 replay](https://github.com/eliottcassidy2000/math/blob/5a5ea087af130f921968ca65b379fc2b540bea63/research/replay_gilbreath_cap14_rule90_endpoint_marks_20261214.js) up to const expect. The exact masks are:
```js
function haz(S,n,k,d,j){
 const G=S[n].map(w=>w.slice(1).map((x,i)=>(x-w[i])/2));
 let T=G.map(g=>g.map(x=>x&1));for(let l=0;l<d;l++)T=T.map(r=>r.slice(1).map((x,i)=>x^r[i]));
 const R=G.map(g=>{let H=g.slice(0,-1),edge=[],D=H.slice();while(D.length){edge.push(D.at(-1));D=D.slice(1).map((x,i)=>Math.abs(x-D[i]));}while(edge.length&&edge.at(-1)<2)edge.pop();let r=edge.reduce((r,x)=>Math.max(x,r-x),0),f=x=>edge.reduce((r,b)=>Math.abs(r-b),x),p=f(g.at(-1)),M=0;for(let a=1;a<g.at(-1);a++)if(r&&p<r&&f(a)>=r)M|=1<<a;return [+(r>0&&p>=r),M,p,r];});
 const F=new Map;T.forEach((r,i)=>{let z=r.slice(j,j+k).join('');if(!F.has(z))F.set(z,[]);F.get(z).push(i);});
 const pairs=[...F.values()].flatMap(f=>f.flatMap((a,i)=>f.slice(i+1).map(b=>[a,b])));
 return {G,T,R,pairs};
}
const {G,R,pairs}=haz(shapes(),58,7,44,3);
const E=pairs.filter(([a,b])=>R[a][0]!==R[b][0]);
const C=Array.from({length:171},(_,j)=>E.reduce((s,[a,b],i)=>s|(((G[a][j/3|0]^G[b][j/3|0])>>(j%3)&1)<<i),0));
const all=C.flatMap((x,i)=>x===63?[i]:[]);
if(E.length!==6||all.join()!=='84'||(C[120]^C[139])!==63)throw Error('mixed bits');
for(let taps of [[32,45],[32,54],[45,54]]){
 const es=E.map(([a,b])=>[a,b].map(x=>taps.reduce((v,i)=>2*v+(G[x][i]>>1&1),0)));
 if(Array.from({length:16},(_,m)=>m).some(m=>es.every(([a,b])=>((m>>a)^(m>>b))&1)))
  throw Error('second-bit standalone checksum');
}
console.log({all,repair:[C[120],C[139]]});
```

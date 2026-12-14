# Cubic compacted checksums for two smaller arithmetic targets

In the [blind compacted-deletion model](https://github.com/eliottcassidy2000/math/blob/59537cd4d364f434ce745cf0c9bfa70158244650/research/gilbreath_cap14_compacted_deletion_both_sides_blind_20261214.md), exactly one raw bit is removed, neither side knows its address, and the retained checksum is a fixed function of the remaining ordered word. On two known eight-tap supports the minimum polynomial degree is **three**:

| Target | Raw tap IDs | Nonzero ANF masks on seven received bits |
|---|---|---|
| 57-label fixed suffix decision, (width, depth, offset)=(10,44,1) | 0,1,4,23,49,164,165,166 | 25,28,32,33,34,36,40,42,44,50,52,64,65,68,73,74,76,82,88,96,104 |
| 58-label decision with any one jointly wheel-admissible predecessor or none, (7,44,3) | 3,4,7,75,90,134,165,166 | 16,18,24,26,42,44,64,65,80,82,97,104 |

The masks use the compacted seven-bit word as an integer with the first received bit most significant. A monomial with mask m evaluates to 1 iff (word & m)=m. The second row keeps only 17 predecessor-sensitive conflicts, not all 20 shape conflicts. Its cubic drops four monomials from the full-shape witness on the same support. This is a fixed-encoder statement: neither the old gap nor the trusted window itself is needed to compute the polynomial. The decoder can use both.

## Short dual certificate for the transported row

For the 58-label support, the following thirteen pairs are all legitimate opposite-color constraints (each compares possibly different deletion positions on the two shapes):

    (15,120),(15,121),(79,114),(71,114),(16,67),(16,75),(23,106),
    (23,122),(23,118),(23,116),(23,117),(23,115),(106,127).

XOR their equations. Every constant, linear and quadratic monomial appears with even parity, but the sum of the demanded differences is 1. This is a standalone obstruction for quadratic checksums on this support, without counting all possible checksums.

## Replay

Take `data` from the [published compacted-deletion replay](https://github.com/eliottcassidy2000/math/blob/59537cd4d364f434ce745cf0c9bfa70158244650/research/replay_gilbreath_cap14_compacted_deletion_both_sides_blind_20261214.js) to get E=data(57,10,44,1,true).E. For the other row use family.wheelplus from the [published transported-hazard replay](https://github.com/eliottcassidy2000/math/blob/b697fa1def7d86335270c4a586bad043c569d387/research/replay_gilbreath_cap14_transport_erasure_checksum_20261214.js) and set E=family.wheelplus.map(({a,b})=>[a,b].map(i=>G[i].flatMap(x=>[x&1,x>>1&1,x>>2&1])).

```js
function polynomial(E,T,d){
 const w=T.length-1,pop=m=>{let n=0;for(;m;m&=m-1)n++;return n};
 const M=Array.from({length:1<<w},(_,i)=>i).filter(m=>pop(m)<=d);
 const V=Array.from({length:1<<w},(_,x)=>M.reduce((s,m,i)=>s|(((x&m)===m?1n:0n)<<BigInt(i)),0n));
 const B=[];function add(x,b){while(x){let i=x.toString(2).length-1;if(B[i]){x^=B[i][0];b^=B[i][1]}else{B[i]=[x,b];return true}}return !b;}
 const words=x=>T.map((_,j)=>T.reduce((v,t,i)=>i===j?v:2*v+x[t],0));
 for(const [x,y] of E){const a=words(x),b=words(y);
  for(let u of a)if(!add(V[u]^V[b[0]],1))return null;
  for(let v of b)if(!add(V[a[0]]^V[v],1))return null;
 }
 let s=0n;for(let i=0;i<M.length;i++)if(B[i]){let [a,b]=B[i];for(a&=s;a;a&=a-1n)b^=1;if(b)s|=1n<<BigInt(i);}
 return M.filter((_,i)=>(s>>BigInt(i))&1n);
}
```

Call polynomial(E,T,2) and polynomial(E,T,3) on each row: the former returns null and the latter yields the displayed cubic. The two stars enforce all crossed deletion constraints since every point in one deletion set must give the same output and each opposing set must give the opposite one. The degree claims are for the two displayed supports; the eight-tap lower bounds are given in the linked earlier notes. This does not handle unlimited predecessors or an actual full-history prime fold.

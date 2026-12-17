# For four palette bits, modulus 11 permits four reads and modulus 17 permits three

Continue the [exact modulus-five budget](https://github.com/eliottcassidy2000/math/blob/67aaec3582be59c936d85a46ae16cd153feab92d/research/gilbreath-mod-five-four-mask-bits-exact-five-error-correcting-reads.md) in its same fixed-modulus model. We require recovery of every abstract four-bit mask after one adversarial symbol error. Allow zero and composite moduli, divisibility guards and every dyadic address 0≤s≤15. The least modulus allowing **four** reports is 11. The least allowing **three** is 17. No smaller number of reads can correct one wrong report for more than one input.

## Exact banks

A pair (s,S) specifies the address and a bit mask S of retained factors; the factor of site j is max(1,s+1−4j). Modulo 11 take
```
(s,S) = (9,6), (13,11), (13,15), (15,13).
```
The four rows are respectively (1,6,2,1), (3,10,1,2), (3,10,6,2), (5,1,8,4) modulo 11. Each of the six pair projections separates all 16 masks, so the full four-row bank has distance at least three.

Modulo 17, use (15,15) three times. The row (16,12,8,4) has 16 distinct subset products. Indeed 3 has order 16 and these four entries have respective discrete logs 8,13,10,12. To certify injectivity it is also enough to directly list their subset products: they exhaust all nonzero residues. Given three reports take their majority and invert the row. Here repetitions mean separate measurements, as in the original noise model.

## Lower certificates, including nonunits

With three reports every single row must distinguish all 16 masks; no modulus below 16 even has enough symbols. At modulus 16 a row using a nonunit cannot be bijective: if one retained factor is even, all eight masks with its bit set give even outputs; if the factor is divisible by four these outputs already have fewer than eight choices. For address s odd, all nonclipped factors share their residue mod four, so if any nonclipped factor is even they either all are divisible by four, or their valuations are all one. In the latter case bijectivity would require all four bits to be active, but every subset of size at least four gives zero and every subset of size three gives the same residue 8. For address s even every factor is odd. Clipping or guarding out a site makes the corresponding bit invisible. Thus modulus 16 also fails. Alternatively the exact replay below checks this lower certificate uniformly.

For four observations the code must be injective on every two-coordinate projection. Form the graph whose vertices are distinct nonconstant allowed rows and whose edges link pairs with injective projections. The problem is exactly existence of a K4, not a count of which individual rows have large alphabets. Two identical rows cannot occur in a valid four-bank below modulus 16. The following replay exhausts the 16 addresses and all guard subsets, including rows with zero factors. It checks no K4 for any modulus q=2,…,10, and verifies the displayed banks.

```js
function row(q,s,S){
 return Array.from({length:16},(_,x)=>{
  let y=1;for(let j=0;j<4;j++)if((S&x)>>j&1)y=y*Math.max(1,s+1-4*j)%q;
  return y;
 });
}
function pair(q,a,b){return new Set(a.map((v,i)=>v*q+b[i])).size===16;}
function hasFour(q){
 const R=new Map();
 for(let s=0;s<16;s++)for(let S=1;S<16;S++){
  const a=row(q,s,S);if(new Set(a).size>1)R.set(a.join(','),a);
 }
 const A=[...R.values()], E=A.map((x,i)=>A.flatMap((y,j)=>j>i&&pair(q,x,y)?[j]:[]));
 for(let i=0;i<A.length;i++)for(const j of E[i])for(const k of E[j])
  if(E[i].includes(k))for(const l of E[k])if(E[i].includes(l)&&E[j].includes(l))return true;
 return false;
}
for(let q=2;q<=10;q++)if(hasFour(q))throw Error('smaller modulus '+q);
const bank=[[9,6],[13,11],[13,15],[15,13]].map(([s,S])=>row(11,s,S));
for(let i=0;i<4;i++)for(let j=0;j<i;j++)if(!pair(11,bank[i],bank[j]))throw Error('bank');
for(let s=0;s<16;s++)for(let S=1;S<16;S++)
 if(new Set(row(16,s,S)).size===16)throw Error('mod 16');
if(new Set(row(17,15,15)).size!==16)throw Error('mod 17');
```

The clique is a literal four-vertex relation graph: each edge checks that the two reports can reconstruct the entire register if the other two are discarded. This is a fixed small arithmetic coding result, not a claim about occurrence of prime patterns.

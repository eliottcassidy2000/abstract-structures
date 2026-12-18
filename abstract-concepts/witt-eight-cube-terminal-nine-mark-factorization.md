# The terminal nine-mark receipts form a two-by-eight product

In the [closed eight-cube packing frontier](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/research/split-witt-eight-cube-complete-frontier-and-one-sided-extension.md), exactly one 11-shore orbit has a compatible set of nine opposite marks. Its sixteen nine-sets are terminal. The orbit representative and these sixteen sets have a rigid decomposition: two competing eight-mark cores and one freely chosen apex (one of the eight words of weight seven).

With eight-bit words encoded as integers, take the peer's normalized shore A and the two cores C,D:
```
A = [0,15,51,60,85,106,150,169,195,216,228]
C = [25,38,76,82,97,133,138,176]
D = [26,37,70,73,112,140,145,162]
```
Every nine-mark receipt is C plus one apex or D plus one apex. They have three possible sizes of pairwise overlap: 8 for the same core, 1 for different cores but the same apex, and 0 otherwise. The corresponding unordered-pair counts are 56, 8, 56. Recovering the named receipt therefore requires a core choice and an apex choice, not merely knowing it is terminal.

## An exact pair-invisible trade and its switch graph
   
Regard the weight-three cores as triples of coordinates 0,…,7. Each covers every pair once except the same four absent pairs (0,1), (2,4), (3,5), (6,7). Their diagonal incidence entries agree too: each coordinate lies in three triples. Thus the two cores give the same entire labelled pair Gram, despite being disjoint. Given the apex and this Gram, there are still two possible receipts.
   
Join a C-triple to a D-triple whenever they share a pair. This graph is the generalized Petersen graph G(8,3), also known as the Möbius–Kantor graph. Here is an explicit witness: label the input vertices by the eight C-triples followed by the eight D-triples; the output labels for G(8,3) are [0,4,11,2,13,6,9,15,1,5,3,8,10,14,7,12], with labels 0–7 on the outer cycle, 8–15 on the inner step-three cycle and the eight corresponding spokes. In particular the switch graph is connected. A partial switch maintaining the pair Gram must include both ends of every edge it touches, so it switches nothing or all sixteen triples. The trade is primitive on this support.

The parity-preserving stabilizer of A has order 32, consists entirely of coordinate permutations in this normalization, and is transitive on the sixteen receipts. Each named receipt has stabilizer of order two. Transitivity does not eliminate the ambiguity with labels retained.

## Standalone finite replay

```js
const A=[0,15,51,60,85,106,150,169,195,216,228],C=[25,38,76,82,97,133,138,176],D=[26,37,70,73,112,140,145,162];
const M=[0,4,11,2,13,6,9,15,1,5,3,8,10,14,7,12];
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const U=Array.from({length:256},(_,x)=>x);
const key=X=>X.slice().sort((a,b)=>a-b).join(',');
const H=U.filter(x=>pop(x)%2&&A.every(y=>pop(x^y)>1));
const found=[];
function visit(P,L){
 if(P.length===9){found.push(P);return}
 for(let i=0;i+9-P.length<=L.length;i++)
  visit([...P,L[i]],L.slice(i+1).filter(y=>pop(y^L[i])>=4));
}
visit([],H);
const expected=[C,D].flatMap(L=>U.filter(x=>pop(x)===7).map(x=>[...L,x]));
if(H.length!==40||found.map(key).sort().join(';')!==expected.map(key).sort().join(';')
 ||found.some(L=>U.some(x=>pop(x)%2&&L.every(y=>pop(x^y)>=4))))throw Error('receipts');
const q=(L,i,j)=>L.filter(x=>(x>>i&1)&&(x>>j&1)).length;
const absent=[];
for(let i=0;i<8;i++)for(let j=i;j<8;j++){
 const v=q(C,i,j);if(v!==q(D,i,j)||(i===j?v!==3:v>1))throw Error('Gram');
 if(!v)absent.push([i,j]);
}
if(JSON.stringify(absent)!=='[[0,1],[2,4],[3,5],[6,7]]')throw Error('absent pairs');
const N=i=>i<8?[(i+1)%8,(i+7)%8,i+8]:[8+(i-8+3)%8,8+(i-8+5)%8,i-8];
for(let i=0;i<16;i++)for(let j=0;j<16;j++)
 if(N(M[i]).includes(M[j])!==((i<8)!==(j<8)&&pop((i<8?C[i]:D[i-8])&(j<8?C[j]:D[j-8]))===2))
  throw Error('Petersen map');
let count=0,moved=0;
const orbit=new Set(),aset=new Set(A),E=new Set(expected.map(key));
function perms(P,L){
 if(L.length){for(const j of L)perms([...P,j],L.filter(x=>x!==j));return}
 const b=x=>P.reduce((s,j,i)=>s|((x>>i&1)<<j),0);
 const image=A.map(b);
 for(const t of A)if(image.every(x=>aset.has(x^t))){
  count++;moved+=+(t!==0);const k=key(expected[0].map(x=>b(x)^t));
  if(!E.has(k))throw Error('orbit');orbit.add(k);
 }
}
perms([],[0,1,2,3,4,5,6,7]);
if(count!==32||moved||orbit.size!==16)throw Error('group');
```

Archive connections: [the marked Pasch trade](https://github.com/eliottcassidy2000/math/blob/4f028b779b9f59ce099cb76012559c3c2b099145/research/hypergraph-pasch-trade-pairwise-gram-frobenius-marked-cokernel.md) supplies the pair-Gram obstruction; [the chi-seven Heawood layer](https://github.com/eliottcassidy2000/math/blob/4f028b779b9f59ce099cb76012559c3c2b099145/01-canon/theorems/THM-850-chi7-face-charge-cyclotomic-law.md) illustrates why a cubic incidence graph can retain a switch that a scalar count drops; [the Cayley–Delannoy tournament calculation](https://github.com/eliottcassidy2000/math/blob/4f028b779b9f59ce099cb76012559c3c2b099145/03-artifacts/drafts/cayley-delannoy-tournaments.tex) distinguishes counts from their factorization by independent choices. The present factorization is for this single finite cube frontier, not an arithmetic-gluing claim.

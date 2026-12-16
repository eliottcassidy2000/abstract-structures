# The fourteen-cycle requires exactly eight fixed pooled cuts

This closes the first gap in the [Hamming-cycle interval construction](https://github.com/eliottcassidy2000/abstract-structures/blob/35b6eae5af858af1722ef01ccd2d1a680d8509ea/concepts/cut-codes/moore-cycle-hamming-length-intervals.md). The model is fixed cut-boundary parity reads, zero marked edges versus two distinct marks, one adversarial wrong reply.

The signature of each edge records membership in the cut boundaries. Every cut meets the cycle in an even number of edges; conversely any row of even weight integrates to a vertex cut by prefix XOR. Thus the columns are a zero-XOR set of size fourteen. To distinguish the radius-one ball of the zero transcript from that of any two-mark XOR, all signature pairs must differ in at least three coordinates.

For seven cuts, translate a hypothetical code so one word is zero. The translation preserves the zero sum because fourteen is even, and it preserves all distances. It suffices to rule out a clique containing zero in the graph of length-seven words at distance at least three, with XOR zero. The exhaustive search below enumerates the other thirteen words in increasing order and forces the last word from the accumulated XOR. Size and pairwise constraints are the only prunes. It visits 3,154,994 states and finds no clique with the required XOR. This rules out nonlinear codebooks too; fewer coordinates can be padded with zeros for this lower bound.

For eight cuts, the list in the replay gives distinct nonzero coordinate boundaries and minimum distance at least three. Prefix XOR gives physical cuts with the exhibited signatures. This exception is in the pooled model, not a statement about any modular product bank. The point transferable to Gilbreath's readout problem is that closure across a seam can raise the query budget beyond the usual sphere count, even when it imposes only a single vector equation.

```js
const pc=Array.from({length:256},(_,i)=>i.toString(2).replaceAll("0","").length);
const words=[121,48,83,22,232,173,130,230,197,186,208,223,126,35];
const xor=xs=>xs.reduce((s,x)=>s^x,0);
if (xor(words)||words.some((x,i)=>words.slice(i+1).some(y=>pc[x^y]<3))) throw Error("upper");
const cols=Array.from({length:8},(_,i)=>words.reduce((s,x,j)=>s|((x>>i&1)<<j),0));
if(cols.includes(0)||new Set(cols).size!==8)throw Error("physical coordinates");
const bits=Array.from({length:128},(_,x)=>1n<<BigInt(x));
const index=new Map(bits.map((b,x)=>[b,x]));
const next=bits.map((_,x)=>bits.reduce((s,b,y)=>y>x&&pc[x^y]>=3?s|b:s,0n));
const count=P=>P.toString(2).replaceAll("0","").length;
let nodes=0;
function completion(P,k,x){
 ++nodes;
 if(k===1)return Boolean(P&bits[x]);
 while(count(P)>=k){
   const b=P&-P, y=index.get(b);P^=b;
   if(completion(P&next[y],k-1,x^y))return true;
 }
 return false;
}
if(completion(next[0],13,0)||nodes!==3154994)throw Error("lower");
console.log({nodes,cols});
```

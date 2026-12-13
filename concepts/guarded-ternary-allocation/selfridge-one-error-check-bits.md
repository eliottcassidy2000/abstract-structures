# One nonlinear bit or two parity bits correct a single Selfridge read error

In the [valid-cover parity register](selfridge-parity-address-decoder.md), keep all 36 raw bits and ask how many additional bits suffice to correct an arbitrary single flip, including a flip in the extra bits. The [fixed probe theorem](https://github.com/eliottcassidy2000/math/commit/af915487667c7723e9bf245b3c808848d69811df) says the weight-two differences have supports exactly the 36 pairs internal to the triples {i,i+12,i+24}. But the **graph on the 144 words** joining distance-two pairs is not a union of triangles: it is exactly a perfect matching (72 edges). This distinction separates two noise costs.

- With an arbitrary Boolean sidecar, **one bit is necessary and sufficient**: color the endpoints of each matching edge oppositely. Each former distance-two pair has distance three in the augmented register. All other pairs started at distance at least four because all words have equal weight. With no sidecar even the midpoint of one matching edge is ambiguous.
- If each extra bit must be a parity of raw positions, **two are necessary and sufficient**. In one linear coordinate, the column labels of the three positions in each triple would need to be pairwise distinct, impossible over F₂. With two coordinates give the three positions in every triple the distinct columns (1,0),(0,1),(1,1). This distinguishes every weight-two difference and leaves distance at least three everywhere.
- With known erasures and no sidecar, all 36 raw positions are necessary and sufficient to tolerate one erasure. Leaving any position unread lets one erase its partner in a weight-two difference. Reading all 36 works because the Hamming distance is at least two.

This concerns systematic readout, where the full raw word is preserved for the flip test, not minimum-length arbitrary encoding or recovery of unknown Rule 90 time.

```js
const M=[2,4,3,12,18,36,9],F=(1n<<36n)-1n;
const R=M.map(m=>Array.from({length:m},(_,r)=>{
 let z=0n;for(let i=r;i<36;i+=m)z|=1n<<BigInt(i);return z;
}));
const W=[];
function visit(i,o,x){if(i===R.length){if(o===F)W.push(x);return;}
for(const a of R[i])visit(i+1,o|a,x^a);}
visit(0,0n,0n);
const pc=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
const deg=W.map(()=>0), E=new Set();
for(let i=0;i<W.length;i++)for(let j=0;j<i;j++){
 const d=W[i]^W[j];
 if(pc(d)===2){deg[i]++;deg[j]++;E.add(d);}
}
if(W.length!==144||deg.some(d=>d!==1)||E.size!==36)throw Error('matching');
for(let i=0;i<12;i++)for(let j=0;j<3;j++)for(let k=j+1;k<3;k++)
 if(!E.has((1n<<BigInt(i+12*j))|(1n<<BigInt(i+12*k))))throw Error('support');
```

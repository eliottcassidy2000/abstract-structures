# Systematic Selfridge correction for two and three wrong bits

Start from the [one-error check costs](selfridge-one-error-check-bits.md). Keep all 36 raw positions, append Boolean check bits, and allow arbitrary flips anywhere in the augmented word. The exact extra cost is **three bits for two errors and five bits for three errors**.

The distance-2 and distance-4 graphs on the 144 valid words are perfect matchings. Their union is 24 six-cycles with alternating edge distances 2 and 4. All nonadjacent pairs within a six-cycle have raw distance 6. The minimum cross-cycle distance is 8. These facts follow from the finite clock replay below, not from the support patterns on raw coordinates alone.

For correction of two errors we need minimum distance five. A distance-two edge requires at least three added bits. Alternate 000 and 111 around every six-cycle; all raw distance-two or distance-four edges then have enough extra distance. Other pairs need none. Thus three suffice.

For correction of three errors we need minimum distance seven. A distance-two edge requires at least five check bits. Assign the 5-bit numbers 0,31,3,28,5,26 around each cycle, starting with a distance-two edge. The three distance-two pairs have check distance five; the intervening and closing distance-four edges have check distance at least three. All six checks are distinct within a cycle, which handles the raw distance-six pairs. Across cycles the raw distance already suffices. Thus five checks give a systematic code correcting three arbitrary flips. We do not claim optimal linear parity checks or optimal redesigns of the raw register.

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
const D=W.map(x=>W.map(y=>pc(x^y))), tag=W.map(()=>-1), order=W.map(()=>-1);
let k=0;
for(let a=0;a<W.length;a++)if(tag[a]<0){
 let u=a;
 for(let j=0;j<6;j++){
  if(tag[u]>=0)throw Error('short component');
  tag[u]=k;order[u]=j;
  const d=j%2?4:2, N=D[u].flatMap((v,i)=>v===d?[i]:[]);
  if(N.length!==1)throw Error('not a matching');
  u=N[0];
 }
 if(u!==a)throw Error('not a cycle');
 k++;
}
if(W.length!==144||k!==24)throw Error('census');
const check=[0n,31n,3n,28n,5n,26n];
for(let i=0;i<W.length;i++)for(let j=0;j<i;j++){
 const d=D[i][j], e=pc(check[order[i]]^check[order[j]]);
 if((tag[i]!==tag[j]&&d<8)||d+e<7)throw Error('distance');
}
```

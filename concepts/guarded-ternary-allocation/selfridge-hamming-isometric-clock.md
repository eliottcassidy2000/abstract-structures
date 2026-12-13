# Selfridge checks with a Hamming-isometric clock

The [six-cycle distance card](https://github.com/eliottcassidy2000/abstract-structures/commit/3172a297201a5292eca9eeba29a766c269fe8b59) and [eighteen-bit linear-equivariant card](https://github.com/eliottcassidy2000/abstract-structures/commit/a8948a60b4721024eecc10cd0fa19ac8a3ceb630) distinguish linearity on all raw words from requiring the clock to preserve the Hamming error model in the check bits. Here the check need not be linear, but its clock must be a Hamming isometry on the entire trailer cube.

Keep the 36 raw bits. A check may be nonlinear and is defined on the 144 valid words. Require one raw rotation to act on the trailer via a fixed Hamming-cube isometry of order dividing 36 (a coordinate permutation with optional fixed bit flips). Require correction of t flips anywhere, including the trailer. The exact minimum trailer lengths for t=1 through 9 are:
`1,3,9,9,11,18,18,21,27`.
If literal coordinate permutations without bit flips are required, the exact length for five errors is 13 instead of 11. Thus the three-error price falls from 18 to 9 by dropping linearity while retaining a metric symmetry, but cannot fall to the arbitrary nonlinear price of 5. The 18-bit linear plateau is a distinct model; its conjugate clock action need not be a Hamming isometry. This is about valid-cover readouts, not about finding a smaller Sierpiński multiplier.

### Lower bounds use the time shift of the closest pairs

The atlas's six-cycles form two orbits of length 12 under rotation; shift by 12 rotates each six-cycle by two places. Equivalently the valid words form four raw orbits of length 36. The four representatives and exact verification are below. For a representative a of the first raw orbit, the same word shifted by 12 is raw distance 6 and by 18 is raw distance 10. If b is the word in the second orbit at phase 24, its distances to a and a shifted by 12 and 24 are 2,4,6. This arithmetic of phases, not just the unlabeled six-cycle graph, gives the stronger bounds.

- One and two errors require 1 and 3 check bits by any distance-two pair. Constant trailers on each raw orbit attain these. For three and four errors the trailer action A must have A^12 nontrivial; otherwise a self-pair at raw distance 6 is unchanged. Its order divides 36 and a signed permutation has order whose odd part comes from coordinate cycle lengths. Having a factor 9 needs at least nine coordinates.
- At five errors A^18 must also be nontrivial (raw distance 10). With at most ten coordinates, the necessary 9-cycle plus at most one fixed coordinate has signed order dividing 18. Thus 11 are needed. Without signs a separate 4-cycle is needed, for 13. This is attainable by replacing the signed 2-cycle of the 11-bit witness with four rotating binary words 0011,0110,1100,1001 in the same order. All distances from that component double.
- A^12 has order dividing three and is equivalent, by bit complementing once, to a pure permutation of triples and singletons. A signed coordinate cycle of length divisible by 9 contributes its length divided by three triples; other coordinate cycles contribute none. A triple gives at most two changed positions under A^12. For six or seven errors the raw distance-6 self-pair requires at least seven or nine changes, so at least six triples, hence at least 18 coordinates. For nine errors at least thirteen changes are needed, hence at least nine triples and 27 coordinates.
- For eight errors, assume at most 20 coordinates. The self-pair requires at least 11 changes, so there are six triples and the trailers of both a and b are nonconstant on every triple. Sum the trailer distances from b to the three A^12 translates of a. On a triple with both words nonconstant the sum is at most 5, by checking their two bit counts. Each fixed coordinate contributes at most 3. The sum is thus at most 30+6=36. But the raw distances 2,4,6 require trailer distances 15,13,11, totaling 39. Hence 21 are needed.
- The same count gives a lower bound 28 for ten errors, but no attainment here. At length 27 there must be nine triples, at least eight mixed for both trailers. If the possible uniform triple is shared, the three-distance sum is at most 8·5+9=49. If the uniform triples differ, it is at most 7·5+2·6=47. Both fall short of the required 19+17+15=51.

### Standalone witness replay

The clock bank in the first card yields the same four rotation representatives below, in insertion order. A signed 18-cycle flips one entering bit; the 21-bit witness leaves three extra bits fixed. The 27-bit witness adds an ordinary 9-cycle. The replay checks all augmented pair distances and the full rotational closure of each seed.

```js
const M=[2,4,3,12,18,36,9],F=(1n<<36n)-1n;
const R=M.map(m=>Array.from({length:m},(_,r)=>{
 let w=0n;for(let i=r;i<36;i+=m)w|=1n<<BigInt(i);return w;
})),W=[];
function build(i,u,x){
 if(i===R.length){if(u===F)W.push(x);return;}
 for(const a of R[i])build(i+1,u|a,x^a);
}
build(0,0n,0n);
const sh=x=>((x<<1n)&F)|(x>>35n),seen=new Set(),O=[];
for(const x of W)if(!seen.has(x)){
 const L=[];let y=x;do{L.push(y);seen.add(y);y=sh(y);}while(y!==x);
 if(L.length!==36)throw Error("raw orbit");O.push(L);
}
if(W.length!==144||String(O.map(o=>o[0]))!==
 "58969418910,58498739610,59032456620,41823169980")throw Error("seeds");
function pc(x){let n=0;for(;x;x&=x-1n)n++;return n;}
const d=(x,y)=>pc(x^y),a=O[0][0],b=O[1][24];
if(String([d(a,O[0][12]),d(a,O[0][18]),d(a,b),d(O[0][12],b),d(O[0][24],b)])
 !=="6,10,2,4,6")throw Error("phase witnesses");
const m18=(1<<18)-1,m9=511<<18;
const r9=x=>(x&~511)|((x<<1)&511)|((x>>8)&1);
const s11=x=>r9(x&511)|((x&512)<<1)|((((x>>10)&1)^1)<<9);
const s18=x=>(x&~m18)|((x<<1)&m18)|(((x>>17)&1)^1);
const s27=x=>(s18(x)&~m9)|(((x&m9)<<1)&m9)|(((x>>26)&1)<<18);
const bank=[
 [1,3,x=>x,[0,1,0,1]],[3,5,x=>x,[0,7,0,7]],
 [9,9,r9,[3,103,5,87]],[11,11,s11,[7,1767,29,1591]],
 [18,15,s18,[597,57645,236581,74816]],
 [21,17,s18,[95464,1963792,1036354,1252612]],
 [27,19,s27,[109896913,27993495,72319759,96736990]]
];
for(const [width,target,T,S] of bank){
 const C=[];
 for(let i=0;i<4;i++){let y=S[i];
  for(const x of O[i]){
   if(y<0||y>=2**width)throw Error("width");
   C.push([x,BigInt(y)]);y=T(y);
  }
  if(y!==S[i])throw Error("closure");
 }
 let min=1000;
 for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)
  min=Math.min(min,d(C[i][0],C[j][0])+d(C[i][1],C[j][1]));
 if(min!==target)throw Error("distance");
}
```

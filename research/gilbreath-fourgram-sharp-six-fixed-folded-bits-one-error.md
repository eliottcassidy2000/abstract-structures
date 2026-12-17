# Six fixed folded bits are sharp for one wrong report

At width 13, retain both pinned four-gap ends and the directed four-gram inventory. The unknown tape is all-prime-wheel-admissible; compatible tapes may have separate starts. The goal is the first failure of the leading-one boundary, not tape reconstruction. At address (d,i), read the bit that the right entry is strictly greater than the left in row d after d absolute-difference folds; i is the zero-based left column. The available depths are 0 through 3, no repeated physical address, and banks must be chosen before seeing the record.

**Exactly six reads are needed to correct one wrong report, and there are exactly two optimal banks.** Both read (2,2), (2,3), (2,6), (3,3), (3,4). For the sixth read choose (1,6) or (2,7). This complements the [record-chosen three-read result](https://github.com/eliottcassidy2000/math/blob/7955d87e54c8dcf3ddebe9cad34d36644bc95089/research/fermat-gilbreath-width-thirteen-sharp-fold-depth-under-noisy-comparisons.md) and the [shallow fixed one-erasure result](https://github.com/eliottcassidy2000/math/blob/eb21138e000b00a39c9871626700851587507cb2/research/gilbreath-width-thirteen-unique-shallow-adjacent-comparison-bank.md).

With the same strict orientation, **one wrong bit plus one erasure is impossible through depth 3**, even with record-chosen addresses: on the common-wheel pair swapping 16 and 61 between slots 5 and 9, the entire 42-bit bank differs only at (2,2), (2,6), (3,4). The three-way signs in Fermat's result need not collapse ties with decreases, so that result does not contradict this obstruction.

## Lower bound and exact list

For each pair set a bit at every address where its strict report differs. A bank must intersect every difference mask for distinct failure answers at least three times: a common received word under one error exists if their distance is at most two. Conversely distance at least three makes the answer unique. The eight separately wheel-admissible witness pairs below leave only the two listed sets among all banks of up to six addresses. The certificate branches on a deficient mask; any completion must add at least the deficit in that mask, so it suffices to enumerate exactly that many new reads as a partial step. All witness records, depths, and odd-prime tests are verified. No equal wheel starts are required in this model.

## Upper bound without a gap cap

Use the same twelve live templates as in the cited adjacent-bank proof. The selected comparisons do not touch the common terminal gap; the first twelve slots contain at most one free label x, with all constants at most 16. At x≥257 every relevant sign is constant: at row d each affine form has integer slope and intercept of absolute value at most 16·2^d, so a compared difference has intercept at most 16·2^(d+1), and a nonzero integer slope dominates it for d≤3. Thus replay through x=256 and one representative of the ray x≥257 suffices for the compared signs. The replayer does not apply the small-prime screen to the ray representative, avoiding a spurious periodic exclusion.

For both banks, after separate prime-wheel tests on the twelve-entry prefixes, the only remaining report collisions at distance below three are a single unordered pair of prefixes (the third and seventh marked templates, in opposite order):
```
1 2 4 8 10 8 12 10 8 10 8 10
1 2 4 8 10 8 10 8 12 10 8 10
```
Both are live through depth 11 and their reversed right-edge folds give exactly the same good terminal half-gaps: all positive evens at most 22. Thus no common last gap separates their actual first failures.

## Archive mechanisms

- [Quartic second and third weights](https://github.com/eliottcassidy2000/math/commit/865bf61b3054fef470ebaa1e17116de9aef58170): the exact support of a difference can be more informative than the total number of observations. Here support intersections force the two banks.
- [Two-path releases and marked traces](https://github.com/eliottcassidy2000/math/commit/df60d6dc2ec120b633ef68d7a45da0f6cec0f398): exact discrimination does not imply robustness. The clean two-read result needs a separate distance-three certificate.
- [Arithmetic tensor geometry](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex): a common error certificate must select a single measured object; one cannot assign each hypothesis an independent reporting budget and count the two repairs as if observed. This is a methodological parallel, not a transfer of a tensor inequality.

This is a local measurement theorem for the wheel model. It neither constructs prime windows nor proves Gilbreath's conjecture.

## Exact replay (JavaScript)

```js
const S=[[[0,1,2,3,4,5,5,5,4,5,5,4,6],[0,1,2,3,4,5,5,4,5,5,5,4,6],[1,2,4,8,6,12,0],[1,2,4,8,6,12,12,12],7],[[0,1,2,3,4,5,5,4,5,5,5,4,6],[0,1,2,3,4,5,5,5,4,5,5,4,6],[1,2,4,8,6,12,0],[1,2,4,8,6,12,12,6],7],[[0,1,2,3,4,3,5,4,3,4,3,4,6],[0,1,2,3,4,3,4,3,5,4,3,4,6],[1,2,4,8,10,12,0],[1,2,4,8,10,8,12],6],[[0,1,2,3,4,4,4,5,3,4,4,5,6],[0,1,2,3,4,4,5,3,4,4,4,5,6],[1,2,4,8,6,0,0],[1,2,4,8,6,6,6],6],[[0,1,2,3,4,3,4,3,5,3,4,3,6],[0,1,2,3,4,3,5,3,4,3,4,3,6],[1,2,4,8,10,0,0],[1,2,4,8,10,8,10],6],[[0,1,2,3,4,4,5,3,4,4,4,5,6],[0,1,2,3,4,4,4,5,3,4,4,5,6],[1,2,4,8,6,10,0],[1,2,4,8,6,6,10],6],[[0,1,2,3,4,3,4,3,5,4,3,4,6],[0,1,2,3,4,3,5,4,3,4,3,4,6],[1,2,4,8,10,0,0],[1,2,4,8,10,8,10],6],[[0,1,2,3,4,3,4,5,2,3,4,5,6],[0,1,2,3,4,5,2,3,4,3,4,5,6],[1,2,4,8,10,0,0],[1,2,4,8,10,8],5],[[0,1,2,3,4,1,2,3,5,1,2,3,6],[0,1,2,3,5,1,2,3,4,1,2,3,6],[1,2,4,8,16,0,0],[1,2,4,8,16],4],[[0,1,2,3,4,1,2,3,5,2,3,4,6],[0,1,2,3,5,2,3,4,1,2,3,4,6],[1,2,4,8,16,0,0],[1,2,4,8,16],4],[[0,1,2,3,4,1,2,3,5,3,4,1,6],[0,1,2,3,5,3,4,1,2,3,4,1,6],[1,2,4,8,16,0,0],[1,2,4,8,16],4],[[0,1,2,3,4,1,2,3,5,4,1,2,6],[0,1,2,3,5,4,1,2,3,4,1,2,6],[1,2,4,8,16,0,0],[1,2,4,8,16],4]];



const pc=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
const bit=x=>x&-x;
function minimal(a){
 const U=[...new Set(a.map(String))].map(BigInt).sort((a,b)=>pc(a)-pc(b)),O=[];
 for(const x of U)if(!O.some(y=>(x&y)===y))O.push(x);return O;
}
function solve(I,d,cap,getAll=false){
 const out=[],seen=new Set();
 function go(x,c){
  if(seen.has(x))return;
  seen.add(x);
  let step=null;
  for(const y of I){
   let k=d-pc(x&y);if(k<=0)continue;
   let off=y&~x,m=pc(off);
   if(k>cap-c||k>m)return;
   let t=1;for(let i=0;i<k;i++)t=t*(m-i)/(i+1);
   if(!step||t<step[0])step=[t,off,k];
  }
  if(!step){out.push(x);return;}
  function pick(m,k,x){if(out.length&&!getAll)return;if(!k){go(x,c+step[2]);return;}
   while(m){const q=bit(m);m^=q;pick(m,k-1,x|q);}
  }
  pick(step[1],step[2],x);
 }
 go(0n,0);return out;
}
function print(x){let A=[];for(let d=0,k=0;d<4;d++)for(let j=0;j<12-d;j++,k++)if(x>>BigInt(k)&1n)A.push(d+":"+j);return A;}

function sign(w){
 let z=0n;
 for(let d=0,k=0;d<4;d++)w=w.slice(1).map((x,i)=>{if(x>w[i])z|=1n<<BigInt(k);k++;return Math.abs(x-w[i]);});
 return z;
}
function hit(w){let d=0;while(w[0]===1){d++;w=w.slice(1).map((x,i)=>Math.abs(x-w[i]));}return d;}
const P=[3,5,7,11,13,17,19,23];
function admissible(w,p){let z=0;return new Set([0,...w.map(x=>z=(z+x)%p)]).size<p;}
const deck=w=>JSON.stringify([w.slice(0,4),w.slice(-4),w.slice(3).map((_,i)=>w.slice(i,i+4).join(",")).sort()]);
const W=[[[1,2,4,8,16,2,4,8,31,2,4,8,1],[1,2,4,8,31,2,4,8,16,2,4,8,1]],[[1,2,4,8,10,8,10,8,19,8,10,8,6],[1,2,4,8,10,8,19,8,10,8,10,8,6]],[[1,2,4,8,10,8,10,8,9,10,8,10,3],[1,2,4,8,10,8,9,10,8,10,8,10,3]],[[1,2,4,8,6,6,6,70,8,6,6,70,3],[1,2,4,8,6,6,70,8,6,6,6,70,3]],[[1,2,4,8,6,12,12,12,6,12,12,6,40],[1,2,4,8,6,12,12,6,12,12,12,6,40]],[[1,2,4,8,16,2,4,8,18,4,8,16,2],[1,2,4,8,18,4,8,16,2,4,8,16,2]],[[1,2,4,8,16,2,4,8,22,8,16,2,3],[1,2,4,8,22,8,16,2,4,8,16,2,3]],[[1,2,4,8,16,2,4,8,45,16,2,4,3],[1,2,4,8,45,16,2,4,8,16,2,4,3]]];
const banks=solve(W.map(([a,b])=>{
 if(hit(a)===hit(b)||deck(a)!==deck(b)||P.some(p=>!admissible(a,p)||!admissible(b,p)))throw Error("witness");
 return sign(a)^sign(b);
}),3,6,true);
const expected=[["1:6","2:2","2:3","2:6","3:3","3:4"],["2:2","2:3","2:6","2:7","3:3","3:4"]];
if(JSON.stringify(banks.map(print).sort())!==JSON.stringify(expected.sort()))throw Error("lower");
function terminal(w){
 const e=[];while(w.length){e.push(w.at(-1));w=w.slice(1).map((x,i)=>Math.abs(x-w[i]));}
 let z=new Set([1]);for(const s of e.reverse())z=new Set([...z].flatMap(t=>s>=t?[s+t,s-t]:[s+t]));
 return [...z].filter(x=>x>0).sort((a,b)=>a-b).join();
}
for(const m of banks){
 let bad=[];
 for(const [i,[a,b,V]] of S.entries()){
  const variable=new Set([...a.slice(0,12),...b.slice(0,12)].filter(j=>!V[j]));
  if(variable.size>1||Math.max(...V)>16)throw Error("parameters");
  for(let x=1;x<=(variable.size?257:1);x++){
   const A=a.slice(0,12).map(j=>V[j]||x),B=b.slice(0,12).map(j=>V[j]||x);
   if(A.join()===B.join()||x<257&&P.some(p=>!admissible(A,p)||!admissible(B,p)))continue;
   if(pc((sign([...A,0])^sign([...B,0]))&m)>=3)continue;
   if(x===257||hit(A)!==12||hit(B)!==12||terminal(A)!==terminal(B))throw Error("upper "+[i,x]);
   bad.push([i,x]);
  }
 }
 if(JSON.stringify(bad)!=="[[2,1],[6,12]]")throw Error("exceptions");
}

```

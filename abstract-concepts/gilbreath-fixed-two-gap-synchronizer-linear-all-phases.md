# One linear-length two-gap word cools every Gilbreath edge

For each length n≥1 and initial cap H≥2 there is a **single** word of positive half-gaps 1 and 2, of length at most 1+5n(H−1), that makes the original portion of every right edge binary. Hence the word synchronizes each same-parity class simultaneously, with no need to observe its parity or its integer state. This improves the quadratic length in the earlier [constant moving-boundary clock](https://github.com/eliottcassidy2000/math/blob/acafa63adcd8c2194768b30da53c8ac6e6bf414c/research/gauss-gilbreath-universal-cap-two-synchronizer.md). It uses a nonconstant boundary and does not assert that the chosen half-gaps occur at consecutive primes.

Use the [moving-strip rule and parity-aware steering](https://github.com/eliottcassidy2000/abstract-structures/blob/191c1818c7fd506f161cb1dfc9fd570e68e49bb4/abstract-concepts/gilbreath-two-positive-gap-linear-same-parity-synchronizer.md): once the first gap is chosen to be 1, each subsequent moving driver bit h can be chosen freely by selecting 1 or 2, because its entirely new input cone has binary differences and the newest input has extreme coefficient 1.

Let N=n(H−1). For each of the 2^n initial parity words, maintain a progress counter p, initialized to zero. Read address i=floor(p/(H−1)); increment p exactly when its updated predecessor is 1 (the driver itself for i=0). The first i addresses have already had H−1 decrements each and remain binary. At address i, a one decrements a hot height and a zero leaves it unchanged. At p=N the whole strip is cold for **all** height assignments of that parity. The progress calculation uses no integer heights, since each predecessor lies in the binary part and its value is therefore exactly computable from parity. Stop tracking finished phases.

Give an unfinished phase weight 2^(N−p), and a finished phase weight zero. For any unfinished phase, of the two candidate h values exactly one increments p: the generated predecessor is h XOR a fixed bit of that phase. Over the two choices, its average next weight is at most three quarters of its current weight. Choose the h with smaller total next weight; this requires only public parameters n,H, not the actual starting edge. After at most 5N such choices the total is bounded by

    2^(n+N) (3/4)^(5N) ≤ (243/256)^N < 1.

As every unfinished phase would have weight at least 2, all phases are finished. This proves the theorem constructively (the displayed greedy implementation enumerates phases, not integers). Whether there is a comparably short explicit small-state clock is a separate question.

This is not a first-hit certificate: histories that were once hot can have the same final edge. It also does not assert that the real prime tape follows the constructed word.

## Exact replay

The code independently applies each chosen word to all 14,962 inputs of edge lengths 1–5 and caps 2–5, checks binary coldness and compares the whole states within each parity class. At H=5 it greedily produces lengths 4,12,20,28,36,45,55 for n=1,…,7.
```js

function fold(e,g){const z=[g];for(const a of e){g=Math.abs(g-a);z.push(g);}return z;}
function universal(n,H){
 const N=n*(H-1);let row=[],S=Array.from({length:2**n},(_,k)=>({v:Array.from({length:n},(_,i)=>(k>>i)&1),p:0})),word=[];
 function move(S,h){
  let next=[],W=0n;
  for(const {p,v} of S){
   let j=Math.floor(p/(H-1)),u=fold(v,h).slice(1),q=p+(j===0?h:u[j-1]);
   if(q<N){next.push({p:q,v:u});W+=1n<<BigInt(N-q);}
  }
  return {next,W};
 }
 let a=move(S,1);S=a.next;row=fold(row,1);word.push(1);
 while(S.length){
  const a=move(S,0),b=move(S,1),h=+(b.W<a.W);
  S=(h?b:a).next;
  const z=fold(row,1),g=z.at(-1)===h?1:2;
  word.push(g);row=g===1?z:fold(row,2);
  if(row.at(-1)!==h||word.length>1+5*N)throw Error("clock");
 }
 return word;
}
function audit(){
 let count=0;
 for(let H=2;H<=5;H++)for(let n=1;n<=5;n++){
  const word=universal(n,H), seen=new Map();
  for(let k=0;k<(H+1)**n;k++){
   let a=[],z=k;for(let j=0;j<n;j++){a.push(z%(H+1));z=Math.floor(z/(H+1));}
   const key=a.map(x=>x&1).join("");let b=a;
   for(const g of word)b=fold(b,g);
   if(b.slice(word.length).some(x=>x>1))throw Error("not cold");
   if(seen.has(key)&&seen.get(key)!==b.join(","))throw Error("not synced");
   seen.set(key,b.join(","));count++;
  }
 }
 return count;
}
if(audit()!==14962)throw Error("wrong census");
```

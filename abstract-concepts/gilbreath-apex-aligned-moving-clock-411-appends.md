# The apex-aligned moving clock certifies 411 arbitrary capped prime extensions

At the actual odd-prime anchor 299,903, the earlier [phase-free ordered-path calendar](https://github.com/eliottcassidy2000/abstract-structures/blob/8f507c8d7cc7d253b0c424d2189fbeef81db81e0/abstract-concepts/gilbreath-ordered-hot-path-cooling-265-appends.md) covers 281 arbitrary appends capped at 64. Use instead the [first-eligible-pulse erasure theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/264f349a9ef887acbadad459ee9d20f0943c1052/abstract-concepts/gilbreath-moving-sparse-first-eligible-pulse-sharp.md) with a shear that aligns all newly reached apices on one row. This certifies 411 arbitrary appends capped at 64, with *no* reads of their parities. At cap 35 the same reading certifies 763 appends. The actual 763 half-gaps through prime 309,359 meet that cap, so the latter guarantee holds even if all their magnitudes are varied independently in [0,35].

Let N=25,987 be the number of old half-gaps and B the old right edge, indexed by absolute depth starting from 0. For appended edge j≥1 write x_j(t+1)=|x_j(t)−x_(j−1)(t)| with x₀=B. The last available depth on edge j is N+j−1. For s≥0 define
```
y_j(s)=x_j(8+j+s),        b(s)=B[8+s].
```
Then y_j(s)=|y_j(s−1)−y_(j−1)(s)| for s≥1. All y_j(0) are capped by H whenever appended half-gaps are capped by H and old B≤H, by closure of [0,H] under absolute difference. The new moving boundary is binary. The final available moving time is S=N−9=25,978, and **at that same time each named j is its own actual apex**. No extrapolation of B beyond the old prefix is needed.

From any time t when the whole width-w strip is capped by H≥2, the next pulse at or after t+w erases height H everywhere, regardless of the intervening binary boundary. Restart there with H−1. A backward array of next pulses gives all 63 erasure times for width 411 and cap 64, with last time 25,961. Width 412 does not fit this particular schedule. For width 763 and cap 35 the last erasure is exactly at S=25,978. At cap 40 the same test covers 664 arbitrary appends. Since the odd-prime half-gap apices newly reached are binary, the corresponding comparison feeding the leading prime-2 wall has the required height 0 or 2. This is a finite, robust extension certificate at this anchor, not indefinite prime renewal.

## Replay
```js
const X=315000,A=new Uint8Array(X+1),P=[];
for(let p=2;p<=X;p++)if(!A[p]){
  if(p>2)P.push(p);for(let q=p*p;q<=X;q+=p)A[q]=1;
}
const i=P.indexOf(299903),infty=i-8,B=[];
for(let j=1;j<=i;j++){
  let h=(P[j]-P[j-1])/2;
  for(let t=0;t<j;t++){const u=h;h=Math.abs(h-(B[t]??0));B[t]=u}
}
if(i!==25987||B.some(x=>x>35)||B.slice(8).some(x=>x>1))throw Error('edge');
const next=new Int32Array(infty+1).fill(infty);
for(let s=infty-1;s>=0;s--)next[s]=B[s+8]?s:next[s+1];
function end(w,H){
  let t=0;
  for(let h=H;h>=2;h--){
    if(t+w>=infty)return infty;
    t=next[t+w];
  }
  return t;
}
if(end(411,64)!==25961||end(412,64)!==infty||
   end(763,35)!==25978||end(764,35)!==infty||
   P[i+763]!==309359)throw Error('calendar');
let cap=0;
for(let j=1;j<=763;j++)cap=Math.max(cap,(P[i+j]-P[i+j-1])/2);
if(cap!==35)throw Error('actual cap');
```
The actual half-gap comparison is on the same diagonal, not at matched ordinary depths. This is analogous to the Rule 30 [quiet-prefix origin change](https://github.com/eliottcassidy2000/abstract-structures/blob/b712239caf8b8202e04b77bf3726043025557323/abstract-concepts/rule30-quiet-prefix-left-clock-and-observable-split.md): keep the true observation endpoint when changing coordinates.

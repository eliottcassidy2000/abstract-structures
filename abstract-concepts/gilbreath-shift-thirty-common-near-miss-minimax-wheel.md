# A common repair wheel: minimizing total failures is not minimizing the worst miss

The [four certified eleven-endpoint near misses](https://github.com/eliottcassidy2000/abstract-structures/blob/1581cebc774e1fb71c0ae8ad239b126fcec9bbc5/abstract-concepts/gilbreath-shift-thirty-four-eleven-endpoint-tuples-short-scan.md) give four named sets of genuinely prime interior sites. Take these *as target sets* for a new CRT start, not as primes to be edited. Protect the eleven endpoints and permit all endpoint-compatible odd starts modulo the cap-29 wheel.

The exact minimax leaves **12** targets in the worst of the four sets (two classes), and its smaller-total witness leaves (11,12,12,12), with total 47. The unique minimum-total row instead leaves (7,8,16,12), total **43**, hence worst 16. Via separate optimal wheels each row can reach 4,7,6,7 respectively, but these four witnesses are not one physical start. This is a different objective from the [common-start two-window frontier](https://github.com/eliottcassidy2000/math/blob/073fb772ca835fe52b9f6ffeca421e31ddee1b50/research/weil-gilbreath-shift-thirty-joint-wheel-cap79-and83.md): these four sets are supported on observed extra primes, not on the entire physical windows.

The displayed minimax and minimum-total progressions are 5428323223 and 5590947013 modulo 6469693230, respectively. Screening indices 1 through 2,000,000 in each left 98 small-prime endpoint survivors (with trial divisors up to 10,000), then 43,17,6,5,1,0 survivors through the first six base-two strong tests. Neither yielded even eleven prime endpoints in this finite scan. A targeted cover does not certify any other interior positions or anticipate prime occurrence.

In the replay a shared site is counted in each of the sets that witnessed it. Each prime's chosen residue acts simultaneously on all four sets. Changing that policy to a union-of-targets score changes the objective.
```js
const T=[[20,39,56,72,81,84,90,110,116,152,156,176,177,180,194,204,209,210,212,240,251,257,261,312,324],[5,15,32,39,41,57,60,72,90,92,110,119,125,126,140,147,162,170,186,207,212,222,257,261,272,284,291,296,300,321,326],[47,69,75,92,95,102,104,110,113,123,138,168,170,173,183,189,195,207,228,240,242,252,258,260,284,285,288,300,308,330],[2,6,15,35,51,69,90,95,96,149,189,195,197,200,207,209,222,252,260,261,272,281,282,284,300,317,329]];
const E=[0,30,62,99,137,167,215,245,275,305,335], P=[3,5,7,11,13,17,19,23,29];
const O=P.map(p=>Array.from({length:p},(_,r)=>r).filter(r=>E.every(e=>e%p!==r)).map(r=>({r,C:T.map(S=>S.reduce((m,x,i)=>m|(x%p===r?1<<i:0),0))})));
const pc=x=>{x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return Math.imul((x+(x>>>4))&0xf0f0f0f,0x1010101)>>>24};
let W=99,S=999,NW=0,NS=0,d=0;
function go(i,X){
 if(i===P.length){
   const v=X.map(pc), w=Math.max(...v), s=v.reduce((a,b)=>a+b,0);d++;
   if(w<W){W=w;NW=0} if(w===W)NW++;
   if(s<S){S=s;NS=0} if(s===S)NS++;
   return;
 }
 for(const {C} of O[i])go(i+1,X.map((x,j)=>x&~C[j]));
}
go(0,T.map(x=>2**x.length-1));
if([W,S,NW,NS,d].join()!=="12,43,2,1,820800")throw Error([W,S,NW,NS,d]);

```

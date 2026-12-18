# The actual-prime parity-product collision separates at every common append

For the two genuine width-35 consecutive-prime windows at 26,292,551 and 84,578,393 in the [prime product replay](https://github.com/eliottcassidy2000/math/blob/042d9280df59d0c9051ce357d94b556a0ad77cd7/research/gilbreath-actual-prime-parity-product-and-exit-collision.md), the next unsigned apices disagree for **every** common nonnegative integer test append. The zero sets are exactly
```
A: 1,3,…,29       (15 possible appended values)
B: 0,2,…,100      (51 possible appended values)
```
In particular every append from 0 through 30 gives opposite zero decisions, as do every even append through 100. For larger appends both apices are positive, but still differ. These are common probes of the old windows, not assertions that they share a literal subsequent prime gap.

The global separation is immediate from parity. If r is a right-edge column, its continuation apex at x has parity x+sum(r). The two column sums are 29 and 100, so no x can equalize the outputs. For x≥sum(r), no absolute value changes sign along the forward fold, so the tail is exactly x−sum(r).

For zero-set reconstruction, work backward from {0}. An old edge value r sends target y to preimages r+y and, when nonnegative, r−y. Zero values do not change a nonnegative intermediate set. This gives the following small exact replay after omitting all zero edge entries, which do not affect the fold:
```js
const R=[
 [9,3,1,1,1,1,1,1,4,1,1,1,1,1,1,1],
 [1,28,27,3,2,10,10,1,3,3,2,2,1,1,1,1,1,1,1,1]
];
function zeros(r){
 let S=new Set([0]);
 for(const u of r.slice().reverse()){
  const T=new Set();
  for(const v of S){T.add(u+v);if(u>=v)T.add(u-v);}
  S=T;
 }
 return [...S].sort((a,b)=>a-b);
}
for(const [i,n,lo,sum] of [[0,15,1,29],[1,51,0,100]]){
 if(R[i].reduce((a,b)=>a+b,0)!==sum)throw Error('sum');
 if(String(zeros(R[i]))!==String(Array.from({length:n},(_,j)=>lo+2*j)))throw Error('exit zeros');
}
```
The full exit-set calculation is stronger than testing the two actual observed append values. It also illustrates query asymmetry: these two states separate with a low point query even though [worst-case wheel families](https://github.com/eliottcassidy2000/abstract-structures/blob/d1124420dddde2e587d19fd12b4180463cd54e7e/abstract-concepts/gilbreath-bounded-pool-exit-query-tradeoff.md) need many point queries.

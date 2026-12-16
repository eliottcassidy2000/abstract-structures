# The aligned four-run and its positive bridge double the exponential gap coefficient

In the strict full-single-rank, zero-mixed, *exact-minimum* sign sector at dyadic width P≥8, the maximum full gap is at least **10,214** at width 16 and **3,430,318** at width 32. Requiring genuine consecutive primes raises these lower bounds by another 54 (to **10,268** and **3,430,372**). The leading coefficient at P=2m+2 is 71156/675≈105.4163, compared with 53 in the [earlier overlap bound](https://github.com/eliottcassidy2000/math/blob/96bd80d738e41e51586fce3a26917879a01cb6df/research/gilbreath-minimum-sign-exponential-overlap-slack-fence.md). This is a sector-specific necessary bound, not a prime-gap construction or a global Gilbreath result.

## Keep the mandatory signs, not just their absolute values

Write X_h for row h in half-gap units, y=X_3, and d_j=X_4(j). By the [exponential bound](https://github.com/eliottcassidy2000/math/blob/dee6ab90de782b15e2d49809e3415338a4606d64/research/ramanujan-gilbreath-minimum-sign-exponential-gap-fence.md), d_j≥B_j, with B_(2i)=3·2^i−2 and B_(2i+1)=4·2^i−2. The positive comparisons into row five imply the integer d_j strictly increases. The [aligned eight-gap lemma](https://github.com/eliottcassidy2000/math/blob/a7c502e0815792832aec914b82f02ecaded79c33/research/ramanujan-gilbreath-three-sign-packet-largest-gap-and-width-lift.md) gives, at every t divisible by eight, signs −++− or +−−+ on d_t,…,d_(t+3). The four following comparisons before the next such run are all positive: in backward row P−5 the visible indices are precisely the four consecutive positions in each eight, and the other positions cannot spend a negative sign at exact minimum.

Subtract the strict unit floor from the five y entries touched by one run. In the −++− case they are bounded componentwise below by
     
    (B_t, 0, B_(t+1), B_(t+1)+B_(t+2), 0).
    
For +−−+, work backward from y_(t+3)≥1. Since d_(t+1)>d_t, its analogous lower vector is
    
    (B_(t+2)+1, B_(t+1)+B_(t+2), B_(t+2), 0, B_(t+3)).
    
The second vector costs at least the first against every nonnegative decreasing weight: the only lost component is at index 3, compensated in full by the gain at index 1. For a noninitial run both orientations also have y_t≥1+Σ_(j=t−4)^(t−1) B_j by the positive bridge. For the first orientation replace the first entry of the floor vector by the max of its old value and this bridge sum. For the second orientation use at least the same new first entry (its own bound already exceeded the old one); the weighted comparison in indices 1–4 is unchanged. The three inter-run y entries after t+4 also cost their running positive bridge sums. None of these charged y sites is shared across runs.

## Three integrations and the finite checks

The first three forward comparisons are positive throughout. Put N=P−1. At the last half-gap, the three left boundary entries have weights 1,N,binom(N,2), and the y_j have decreasing weights binom(P−2−j,2). Apply the above lower vectors run by run.

For a consecutive-prime tape, its first eight gaps (up to reflection) have eighth gap at least 272 by the [sharp mod-3/mod-5 wheel](https://github.com/eliottcassidy2000/math/blob/a7c502e0815792832aec914b82f02ecaded79c33/research/ramanujan-gilbreath-three-sign-packet-largest-gap-and-width-lift.md). Our width-eight calculation gives 218. The difference between weights at P and at 8 is nonnegative and decreasing on the first five y positions; its boundary weights are nonnegative too. Thus the same first-run estimate applies to that difference, and the extra 54 survives without charging the first block twice.

For the leading constant write P=8L, t=8a, r=L−1−a. Up to bounded offsets the eight lower positions in a noninitial run, in units 16^a/4, have vector (21,0,16,40,0,48,112,208). The final run has only its first five positions. The weighted sum of this vector is 14240r²−580r+739 when all eight indices are formally included with weights (6+8r−j)(5+8r−j)/2; subtract 208 at r=0 to remove the formal last position. With full-gap conversion and 2^m=8·16^(L−1), the coefficient is [Σ_(r≥0)(14240r²−580r+739)/16^r−208]/16 = 71156/675. The initial-run exception and bounded offsets change only O(P³).

```js
function fence(P){
 if(P%8||P<8)throw Error("width");
 const B=j=>(j%2?4n:3n)*(1n<<BigInt(j>>1))-2n,Y=[];
 const sum=(i,j)=>{let x=0n;for(;i<j;i++)x+=B(i);return x};
 for(let t=0;t<=P-8;t+=8){
  const bridge=t?sum(t-4,t):0n, first=B(t)>bridge?B(t):bridge;
  Y.push(...[first,0n,B(t+1),B(t+1)+B(t+2),0n].map(x=>x+1n));
  if(t+8<P)for(let i=5;i<=7;i++)Y.push(1n+sum(t+4,t+i));
 }
 const N=BigInt(P-1), bin=x=>x*(x-1n)/2n;
 return 2n*(1n+N+bin(N)+Y.reduce((a,y,j)=>a+bin(BigInt(P-2-j))*y,0n));
}
if(String([8,16,32].map(fence))!=="218,10214,3430318")throw Error("replay");

```

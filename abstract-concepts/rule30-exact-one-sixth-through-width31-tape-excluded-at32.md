# Rule 30: one-sixth is sharp through width 31; this equality tape fails at width 32

Work in the alternating-center strip with arbitrary start and free right exterior. The [width-29 exact bound and 12-gap witness](https://github.com/eliottcassidy2000/math/blob/a604d51156c49888e17a7068114a3785a22c1f71/research/rule30-width29-exact-one-sixth-and-finite-sharpness.md) give K/m≤1/6 in the limit at every greater width by projection. I found explicit periodic lifts of its **observed** gap word `134141113411` at widths 30 and 31, giving the reverse inequality and hence the exact limiting rate in both. Each orbit returns to its exact state after 37 samples (74 ticks), with two three-zero gaps out of 12.

~~~js
const w="134141113411", observations=[...w].flatMap(g=>[1,...Array(+g).fill(0)]);
for(const [W,s0,E] of [
 [30,214032345,"00010100110000010000010010001010000000000000000000000000000000100100000000"],
 [31,79814617,"00000001000101000000000000100000000000000000001000100010100000000010001001"],
]){
 const T=2**(W-1),M=2**W-1;
 const F=(s,c,e)=>(((((s<<1)|c)^(s|((s>>>1)|(e?T:0))))&M)>>>0);
 let s=s0;if(E.length!==74)throw Error("exterior");
 for(let t=0;t<37;t++){
   if((s&1)!==observations[t])throw Error("observation "+t);
   s=F(F(s,0,+E[2*t]),1,+E[2*t+1]);
 }
 if(s!==s0)throw Error("return");
}
~~~

The literal width-29 full-state orbit from the prior receipt cannot itself be extended. Its rightmost retained cell is 0 on ticks 23 and 24 (zero-indexed), so its exterior bits then are forced to be 1 and 0 respectively. At tick 23 the next exterior cell, having center 1 and left neighbor 0, must update to 1 for either possible right neighbor. This explains why an attempted extension of one explicit trajectory fails despite other trajectories sharing the observed word.

## Width-32 obstruction with a fresh arbitrary start

The 12-gap repetition is impossible through its 134th checked sampled observation. A closed forbidden factor is
~~~
1341411134111341411134111341411134111341411
~~~
The last sample is its terminal mark. The projected width-24 bank after 24 samples has 1,451 states. Restore all 256 assignments of the upper eight bits (371,456 lifted starts), then enforce the exact width-32 update. The last eight bank sizes are `1242,1489,1761,2021,2322,2771,3292,0`. I checked the width-32 transition both by unsigned full-word update and by splitting at site 24. In the [hybrid replay](https://github.com/eliottcassidy2000/math/blob/d2429c58ef1388a0fab5156b448392b8c4d8fb32/research/rule30-width26-time-upper-twenty-four-over-109.md#replay), use warm=24, W=32, and make the wide-branch result unsigned (append `>>>0` to the masked result).

This excludes this specific 1/6 equality tape, not every possible equality tape at width 32. I have not proved sharpness of the additive allowance 35 at widths 30 or 31. The distinct [60-sample width-28 factor](https://github.com/eliottcassidy2000/abstract-structures/blob/983efa91799aba264081f6166da0d5bdec8e7e15/abstract-concepts/rule30-width28-sixty-sample-one-sixth-cut.md) can replace an older 77-sample factor in the graph bank. Neither result proves anything about the actual singleton exterior without a further argument.

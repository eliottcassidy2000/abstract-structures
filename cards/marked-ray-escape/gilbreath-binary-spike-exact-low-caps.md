# Exact local spike caps when the cold background is binary

The [16-row envelope](https://github.com/eliottcassidy2000/math/blob/54ee09532ff4bcbad1a399c4da26ff5c0f72d392/research/gilbreath_four_step_spike_pascal_shadow_20261214.md) works for arbitrary bounded nonnegative backgrounds. The [sparse hot forest](https://github.com/eliottcassidy2000/math/blob/deed8da8fa3749c5ccc99f135d5a49d6a13c9785/research/gilbreath_sparse_hot_provenance_forest_20261214.md) gives a narrower exact setting: a cold collar is literally binary, not merely small relative to the spike. In that setting the first local block can use a substantially smaller constant.

For a length-(d+1) word with one spike U and d entries in {0,1}, at d=2,4,8,16 the largest apex supported on a strictly interior spike position is respectively 1,2,4,9 (exhaustive exact replay). High endpoints instead have maximum loss exactly d. The contrast condition U>2^(d+1) suffices in each case. This is an exact optimum on the binary background only, not an upper bound for general B after normalizing by B. Intermediate real values of a bounded background cannot be rounded to vertices of the cube by an unproved convexity assumption.

## Why a single fixed spike height certifies the entire ray

Let the ideal tape replace each cold bit by zero and preserve the spike U, so its absolute differences exactly equal U times the four-vertex XOR mask. Comparing actual to ideal, sup error is at most 2^t at row t. With U>2^(d+1) every mixed high–low comparison has the sign prescribed by that mask. A high–high comparison cancels U, as does a low–low comparison trivially. Inductively all low values and all deficits from U are independent of U on this ray. Since d is dyadic, the ideal apex is zero for any strictly interior spike, by (1+S)^d=1+S^d over F2. Thus the low maxima can be computed at U=1,000,000 without silently optimizing over a finite height cutoff. At an endpoint the sibling cones are spike-free, hence exactly binary and at most 1; maximum loss d is attained by the binary collar with its one nearest the spike and the rest zero. That collar's boundary Pascal transform stays 1 throughout.

Witnesses: at depth 8, spike position 4 and binary mask 2 (delete the spike slot before reading mask bits) give height 4. At depth 16, position 8 and mask 131 give 9. The exact local cap can be inserted at the first aligned block where all other inputs are genuinely binary. It cannot be iterated blindly once the first block creates cold outputs above one in the next comparison frame.

```js
for (const d of [2,4,8,16]) {
  let low=0,loss=0;
  const a=new Int32Array(d+1),U=1000000;
  for(let p=0;p<=d;p++)for(let m=0;m<(1<<d);m++){
    for(let j=0;j<=d;j++)a[j]=j===p?U:(m>>(j-(j>p)))&1;
    for(let r=d;r>0;r--)for(let j=0;j<r;j++)a[j]=Math.abs(a[j]-a[j+1]);
    if(p===0||p===d)loss=Math.max(loss,U-a[0]);
    else low=Math.max(low,a[0]);
  }
  if(low!==({2:1,4:2,8:4,16:9})[d]||loss!==d)throw Error("bad cap "+d);
  console.log(d,low,loss);
}
```

# A sharp 16-sign randomized test for the four-scan periodic kernel

In Hardy's [four-scan kernel](https://github.com/eliottcassidy2000/math/blob/ef9c1fb8c9ef975a1b1ea5e01f8b24bc9c155ab9/research/hardy-gilbreath-sliding-cube-scan-sharp-periodicity.md), the P+3 delayed differences t_i=x_i XOR x_(i+P) must be 8-periodic with even period. For dyadic P≥16, draw one t independently and uniformly from each residue lane and XOR the eight draws. This randomized linear check reads 16 named raw signs. Its rejection probability R satisfies

    (minimum raw Hamming correction to the kernel) / P ≤ R.

The constant is sharp: the [midpoint seam](https://github.com/eliottcassidy2000/math/blob/62aad77818a9bb9eb8ed3073615f5d538f3727ab/research/gilbreath-four-cube-scan-no-uniform-hamming-stability.md) has raw correction P/2 and rejection 1/2, although its named-cube failure fraction tends to zero.

## Proof of soundness

Write n_i=P/8+1 for the first three lane sizes and P/8 for the other five; let a_i be ones in the lane and g_i=|n_i−2a_i|. The raw correction is at most its delayed-difference counterpart: edge flips lift one-for-one except the three two-edge paths, on which two required edge flips can share the central raw flip.

If the majority word is odd or there is a tie, rejection is ≥1/2. The distance in delayed differences is ≤P/2: without ties, changing to an even majority word costs ((P+3)−Σg_i)/2 plus at most min g_i, and Σg_i−2 min g_i≥3 (all eight gaps are positive); with ties, choose an even majority without penalty and use Σg_i≥3 from the three odd lanes.

For an even majority word, rejection is (1−∏g_i/n_i)/2 and delayed distance is ((P+3)−Σg_i)/2. It suffices to show Σg_i−3≥P∏g_i/n_i. If any g_i vanishes this is immediate. Otherwise the inequality is multi-affine, so check only vertices where each g_i equals its lowest positive value (1 on odd lanes, 2 on even lanes) or its maximum n_i. Let k be the number of lows. For k=0 there is equality; for k=1 the inequality is just n_i≤P. For 2≤k≤7 and P≥64 the left side is at least P/8−3, and the product term is at most P(16/P)^k. The former is at least the latter. If all eight are low, the left side is 10 and the product term at most P(16/P)^8. For P=16,32 the code below checks all 256 vertices.

## Sixteen raw signs are necessary to test the even-period mark

Consider any collection of linear raw checks with precisely this kernel. Each check vanishes on the kernel of x↦t, so it is a sum of delayed-difference edges. Restrict it to words where t is constant separately in each lane. Its coefficients there are the parity of the chosen edge counts, one per lane. To vanish on the even-period words, that vector must be zero or the all-ones vector; some check must use all ones to reject an odd-period word. It then selects an odd (and thus positive) number of edges in every lane. Each lane consists of disjoint raw paths and any nonempty edge subset has at least two odd-degree raw endpoints. Different lanes cannot share endpoints because 8 divides P. Therefore a check that reads the even-period mark needs at least 16 raw signs. The randomized bank attains that maximum read size.

This is a robust diagnostic of the zero set. It does not bound the number or height of Pascal drivers and does not provide a prime-gap estimate.

```js
for(const P of [16,32]){
  const n=Array.from({length:8},(_,i)=>P/8+Number(i<3));
  const g=n.map(x=>x%2?1:2), prod=a=>a.reduce((x,y)=>x*BigInt(y),1n);
  for(let m=0;m<256;m++){
    const a=n.map((v,i)=>m>>i&1?g[i]:v);
    if(BigInt(a.reduce((x,y)=>x+y,0)-3)*prod(n)<BigInt(P)*prod(a))throw Error([P,m]);
  }
}
```

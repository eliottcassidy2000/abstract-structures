# Unequal Pascal rounding with a dyadic residual defect

Extend the [power-period radius formulas](https://github.com/eliottcassidy2000/abstract-structures/blob/db813dcc11af891a499e02deeb041ca11606907c/concepts/marked-path-jet-comparison/gilbreath-pascal-unequal-power-period-radii.md) to every residual dimension c=p-d where p is a power of two and d is a smaller power of two. Keep the earlier notation for the r-address circle, unequal weights, and period class totals W_i. Then the exact maximum loss is
```
sum_{i=0}^{p-1} floor(W_i/2)
+ #{0 <= a < d : W_i is odd for every i = a mod d}.
```
In the contiguous incomplete period write e=Ap+B with 0<=B<p. The extra count is **max(0,B-p+d)** when A is even and **max(0,d-B)** when A is odd. This is constructive and handles all positive integer L.

Indeed, on a word of period p, the operator Delta^(p-d) is the sum of the shifts of lengths 0,d,2d,...,p-d, since p and d are powers of two. Its kernel is exactly the product of d even-parity lanes. For each lane apply the balancing proof of the earlier note: select nearest-half weights independently; the extra unit is attained iff all class weights in the lane are odd. There are at least two classes in each lane. For the explicit count, W_i=(r/p)L+A+[i<B], so its parity is A xor [i<B]; r/p is even. A lane fits entirely inside the initial B sites iff a+p-d<B, and entirely after them iff a>=B. The underlying weighted-radius reduction from the rounded lift remains the one in Euclid/Gauss, so this is a sharp loss formula, not only a lower bound. The formula leaves residual dimensions whose distance from the next dyadic power is not dyadic open.

For example take r=16, h=10 (so c=6, p=8, d=2), L=2, e=7. One parity lane has only odd class costs and the other has a free tie; the base mass is 16 and the exact worst loss is 17. This case is not an endpoint h=r/2+1 or h=r-1. All three boundary analogies in the linked note carry over lane by lane.

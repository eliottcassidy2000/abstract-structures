# Why the (2,1) Gilbreath test accepts every mask

The [binary-mask census](https://github.com/eliottcassidy2000/math/blob/835a1fe8f0cbf8e13b7bf24437a9b5024cc07f8d/research/riemann-gilbreath-dyadic-block-pascals-and-single-height-pair-test.md) found that (2,1) accepts every mask through length 16, while the separate [(3,1) Pascal normal-form question](https://github.com/eliottcassidy2000/math/blob/021f2e3f57151df0f4e25f3397e185e212aa2d73/research/gilbreath-three-one-mask-pascal-normal-form.md) behaves differently. Here is an all-length explanation for (2,1), plus a sharp description of which input heights are blind to every mask.

## Mismatched masks are allowed

Write D for adjacent absolute differences. Let L be a power of two and let u,v be any two binary words of length L. The first fine block is 2u and the second is v. Write s for the first 1 of v, or s=L if v=0. After L steps, the length-L output is exactly
```
out[j] = 2u[j]    for j<s,
out[j] = v[j]     for j>=s.
```
In particular for equal masks u=v the result is always v. The formula retains the *address* of the first odd cell, not just the presence of one.

Proof. Every height is 0,1 or 2. A child can be 2 only if its parents are 0 and 2; no parent of odd height can pass a height 2. At fine time r, the leftmost odd height is at L+s−r: that is propagation of the leftmost nonzero coefficient under the binary Pascal rule. Initially no height 2 lies on or to its right. Inductively none reaches the new frontier: its parent at the old frontier is odd, and all other sites to the right have no height-2 parent. Thus once j is on or to the right of the final frontier, its value is its parity, namely v[j] by the dyadic two-endpoint Pascal row. If j<s, the entire dependency interval [j,j+L] contains only even initial values. Divide those by 2: on {0,1} the evolution is XOR, and the dyadic endpoint read is u[j], because v[j]=0. The zero word case is the same all-even calculation.

## Exact blindness of a single height pair

For any dyadic L≥4, a pair of nonnegative real heights (a,b) accepts **every binary mask** in the equality D^L(a*w,b*w)=|a−b|w if and only if a=0, b=0, a=b, a=2b, or b=2a. For L=1,2 all pairs accept all masks. The list concerns acceptance by every mask, not which particular masks pass at (3,1).

Sufficiency for the doubled pairs follows from the frontier, homogeneity, and reversal. If a=b, the row is one height times a binary periodic word, and the two dyadic endpoints cancel. If one entry is zero, the same binary endpoint rule returns the other height times the mask. At L=2 the three nonzero binary masks are Pascal pulses.

For necessity, reverse if needed and suppose a>b>0. At L=4, the mask 1001 gives last output |b−|a−2b||, which differs from the required a−b for every a>2b. For b<a<2b put d=a−b and use mask 1011 in left-to-right order. The four fine steps give second output b−|b−2d|=2min(d,b−d)>0 where the mask is zero. These calculations allow arbitrary real heights. Inflate either witness to L=4·2^s by retaining its four values at spacing 2^s in each block, filling the rest with zeros. The [dyadic zero insertion identity](https://github.com/eliottcassidy2000/math/blob/96ad7679b37cf0d08e41ef25e0a4f092ab829db7/research/fermat-gilbreath-dyadic-nonlinear-zero-insertion-deck-height.md) carries the failing cell to the corresponding fine address. One may use zero-extended tapes in this step; all tested cells depend only on the two given fine blocks.

This explains why replacing a physical height read by a particularly simple test can erase all structural constraints. It gives a positive exact rule for a synthetic front, not an assertion about the leading wall of the prime tape.

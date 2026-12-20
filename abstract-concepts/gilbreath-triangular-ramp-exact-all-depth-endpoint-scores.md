# The triangular-ramp chart works at every non-dyadic depth

[Shannon's triangular-ramp construction](https://github.com/eliottcassidy2000/math/blob/7ed7ac0f6736ac1a83a610729d5cee0e3ec08589/research/shannon-gilbreath-triangular-ramp-infinite-admissible-unit-deficit.md) uses the positive half-gap word
```
L,L−1,…,1,H,H−1,H,1,2,…,R,   L+R=n−2.
```
For each n≥5 let x be the largest power of 2 at most n, and put k=n−x. At dyadic n this chart cannot attain apex H−2. At every other n it does, and **the exact largest smaller endpoint score within the chart** is min(k, floor((n−3)/2)). The cap is free to grow; no assertion is made that these templates occur on actual consecutive primes or are optimal outside this chart.

Take H>2 max(L,R) divisible by every odd prime up to n+2. Shannon's common nonsquare test applies independently of the two positive ramp lengths: modulo each tested odd prime the marked positions are two translated triangular ramps, whose joint missing-residue test is the existence of two nonzero nonsquares summing to 10. The same calculation and the site-count bound for larger primes therefore establish full admissibility for any L,R here. The endpoint score is min(L,R).

The first difference row is all ones except at L−1 and L+2, which equal H−1. The apex is H−2 exactly when one but not both indices is a submask of n−1. At n=x the mask has all low bits, so both are submasks. For 1≤k≤x−3 choose L=k and R=x−2: L−1=k−1 is a submask of n−1=x+(k−1), and L+2=k+2 lies strictly between k−1 and x. Conversely, if both ramps exceed k, then k+1≤L≤x−3. Both indices are below x but exceed k−1, so neither is a submask. This proves exact score k in that range.

For k=x−2, the mask n−1=2x−3 is missing only bit 1 below 2x. Perfect balance L=R=x−2 gives L−1=x−3 and L+2=x, both carrying bit 1 equal to zero. Move one step to L=x−3, R=x−1: L−1=x−4 passes while L+2=x−1 fails. The score is exactly x−3. For k=x−1, the mask n−1=2x−2 is missing only bit 0, and the two indices have opposite parity, so near-perfect balance is attainable with score x−2. These are the two end-of-block exceptions to the rising k score.

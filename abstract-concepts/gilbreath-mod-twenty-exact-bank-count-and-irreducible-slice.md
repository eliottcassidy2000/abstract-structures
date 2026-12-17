# Mod 20 separates periodic optimal cost from universal block extraction

The [mod-20 block decomposition](gilbreath-mod-twenty-eventual-optimal-block-decomposition.md) shows that exact-slope banks at distance D=42k split into blocks at distances 42 and 84. The primitive 42-block can be impossible to extract **at arbitrarily large distances**, even from an exact-slope optimum. The full face also has a short counting formula.

## Which block mixtures can occur?

In the published injective parametrization write the coordinates as (v,r,u,a,b), with
```
ceil(9k/2) ≤ v ≤ 9k,
0 ≤ r ≤ 11k−v,  0 ≤ u ≤ 2v−9k,  0 ≤ a ≤ 5k,  0 ≤ b ≤ 3k.
```
If a decomposition has m distance-84 blocks, it has k−2m distance-42 blocks. Consequently its possible v range is precisely
```
5(k−2m)+9m ≤ v ≤ 9k.
```
This is sufficient as well as necessary: integer intervals add without gaps, so choose a v in each summand. The remaining independent coordinate capacities add to the specified total capacity, so distribute each coordinate across the summands. The allowed m are therefore exactly all integers between max(0,5k−v) and floor(k/2).

In particular, at even k and v=9k/2 every allowed decomposition uses only distance-84 blocks. A distance-42 exact-slope block cannot be subtracted: it would require v≥5+ceil(9(k−1)/2)=9k/2+1. Such a subtraction could not leave a positive-excess optimum either, because the original bank had zero excess. This gives an infinite obstruction despite eventual period 42 in the optimal *cost*. At odd k, or at higher v in an even degree, every such bank allows a distance-42 removal. The exceptional even-degree slice contains (13k/2+1)(5k+1)(3k+1) banks, including **1,078 irreducible distance-84 banks** at k=2.

## Count all exact-slope banks

Put n=floor(9k/2)+1. Counting the independent coordinate choices gives
```
E(k) = (5k+1)(3k+1) Σ[v=ceil(9k/2)..9k] (11k−v+1)(2v−9k+1)
     = (5k+1)(3k+1)n[(2k+1)(9k+1) + (5k−1)(n−1)/2 − (n−1)(2n−1)/3].
```
The second form follows by putting v=9k−j. The sequence starts 1, 3120, 60445, 380800, 1462734. It counts multisets of distinct report partitions within the known exact-slope face, not query orders. Its ordinary generating function is
```
(1+3118z+54202z²+250558z³+544761z⁴+631840z⁵+406668z⁶+
 132488z⁷+17308z⁸+256z⁹) / ((1−z)^6(1+z)^4).
```
For instance, since the two parity restrictions are degree-five polynomials in k, multiplication by (1−z²)^6 gives a finite numerator supported through degree 11, which can be computed from the first 12 exact sums. Cancel (1+z)^2 to obtain the displayed form.

This is a concrete distinction between an eventual linear tariff and extraction of a canonical local block. It is an abstract palette-bank result, unrelated to prime occurrence.

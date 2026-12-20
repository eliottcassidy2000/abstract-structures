# Four-color ring: exact distance and optimal one-bit read

**Exact finite model, not a prime-adjacency result.** Let m independent uniform permutations of four colors be conditioned to have ordered product 1. At each site report the number z of fixed colors. Compare to independent fixed-color reports. Following the [long-ring visible-character quotient](gilbreath-palette-ring-tv-visible-character-quotient.md), the character formula gives the following four weighted rows, in report order (4,2,1,0):
    
    sign   1 -6  8 -3
    std    1  2  0 -3
    twist  1 -2  0  1
    two    1  0 -4  3

Each entry is 24 times the unconditional report probability times the conditional normalized character. For a word let S,A,B,C be the respective products. Its signed probability difference is (S+9A+9B+4C)/24^m, by the central convolution/character identity. Let b,c,d count reports 2,1,0, respectively.

The binary split {4,1}|{2,0} uses the sign of S. Its TV numerator on denominator 2*24^m is L=18^m+18*2^m+4*(-6)^m, by summing the rows against (+,-,+,-). On the full word, the likelihood points against that sign exactly in two disjoint cases:
- b=0,c=1,d even: the ratio of the signed numerator to S is -1. In general when b=0,c>0 it is 1+4*(-1)^(c+d)/2^c.
- b=1,c=0,d>=1: the ratio is -2+3*(-1/3)^d. In general when c=0,b>0 it is 1+9*3^(-b)*[(-1)^b+(-1/3)^d]. 
When b,c>0 only S survives. When b=c=0 the ratio is 10+9*(-1/3)^d+4*(-1)^d>0. Thus for m>=2 the full TV exceeds that binary TV by exactly

    m*[16*4^(m-1)+4*(-2)^(m-1)+6]/24^m.

Indeed the first exception contributes 4m*(4^(m-1)+(-2)^(m-1)); the second contributes m*(12*4^(m-1)+6), after dividing the TV numerator by two. The leading lost distance is 4m/6^m; this is smaller than the oscillating correction already in the binary read.

**Optimal one-bit bank.** Allow arbitrary site-dependent functions of z, but no feedback or extra reads. Randomized local channels cannot improve the maximum by convexity separately in each channel. Up to complement, the seven nonconstant binary partitions have the following contrast vectors (twice subset sums):
    
    (2,2,2,2),(-10,6,-2,2),(18,2,2,-6),(6,6,-2,-6),
    (-4,-4,4,8),(-16,0,0,8),(12,-4,4,0).

For any bank take componentwise products and sum with weights (1,9,9,4); its absolute value divided by 2*24^m is TV. If any site differs from the split with contrast (18,2,2,-6), the numerator is bounded by 16*18^(m-1)+9*6^m+9*4^m+4*8^m. This is less than L for m>=6 (verify at 6 even with L replaced by 18^m-4*6^m, then divide by 18^m and use monotonicity). Direct enumeration of 7^m banks at m=1,...,5 gives unique maximizing contrast pattern up to complements: rows 1,5,3,3,3 respectively, used at every site. Numerators are 46,560,5112,110448,1859040. Thus the parity-surrogate split is uniquely optimal from length three on; at length two the optimum instead reports whether z is 4 or 0. At length one identity alone gives full TV.

Independent exact integer check: enumerate the 4^m words for m=2,...,9, starting with four products equal to one; each letter multiplies by its column. Sum absolute weighted products and divide by two. The resulting numerators on denominator 24^m are 394, 3390, 59216, 950350, 17197572, 306011882, 5515434928, 99168940854. For the one-bit enumeration use the same loop with the seven contrasts instead of four columns. The two exception languages isolate what a parity-first adaptive refinement would have to decide, by contrast with the [S3 refinement](https://github.com/eliottcassidy2000/math/blob/2be0e8eea989b49d36b6e34ccfca6263e373b224/research/cauchy-gilbreath-s3-parity-first-adaptive-refinement.md).

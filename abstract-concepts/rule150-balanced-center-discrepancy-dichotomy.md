# A fair Rule 150 center can have bounded or logarithmic discrepancy

Use the [fixed-seed decomposition](https://github.com/eliottcassidy2000/abstract-structures/blob/ebdebb4926d2ecb44e0004b1894abc2b1e587c3d/abstract-concepts/rule150-stationary-center-aperiodicity-and-exact-balance.md) for the stationary center of additive elementary Rule 150. For a fixed finite seed and a dyadic M greater than its radius, write the center as C(Mn+r)=A_r XOR B_r g(n), with g(n)=v₂(n+1) mod 2. Set
```
U = sum A_r,
Delta = sum (1-2 A_r) B_r,
rho = (U+Delta/3)/M.
```
The sum of a whole packet at quotient time n is U+Delta g(n). This distinguishes a fair center whose packet totals are always the same from a fair center with a persistent count variation.

Let E(T) be the count before time T minus rho T. Set H(n)=3 sum_{j<n} g(j)-n. The even positions of g are zero and g(2j+1)=1-g(j). Consequently H(2n)=-H(n) and H(2n+1)=-H(n)-1, or explicitly H(n)=-b_0+b_1-b_2+b_3-... for the binary digits of n. Then for 0≤r<M,
```
E(Mn+r) = Delta H(n)/3 + sum_{j<r} C(Mn+j) - rho r.
```
As n runs from 0 through 2^k-1, the exact maximum and minimum of H are floor(k/2) and -ceil(k/2), attained by alternating digit strings, with opposite choices for the least significant digit. Thus E is bounded if and only if Delta=0. Otherwise its sharp signed logarithmic coefficients are
```
limsup E(T)/log2(T) =  |Delta|/6,
liminf E(T)/log2(T) = -|Delta|/6.
```
A larger admissible dyadic M preserves |Delta|: under doubling, the next two packets have g(2n)=0 and g(2n+1)=1-g(n), so the coefficient changes sign. More precisely its absolute value, including its vanishing, is intrinsic; the sign depends on the parity of the number of dyadic refinements.

Two equally fair, aperiodic examples on the first possible radius, five, are:
  
| One-sites | A+2B at residues 0 to 7 | Delta | Effect |
|---|---|---:|---|
| {1,2,5} | 0,1,1,3,0,2,2,3 | 0 | Prefix discrepancy in [-1/2,1]; every interval has absolute discrepancy at most 3/2, sharp |
| {1,2,3,5} | 0,1,1,2,0,1,2,2 | 3 | limsup and liminf coefficients +1/2 and -1/2 |

The first row's range follows by checking its eight partial sums for g=0 and g=1; times 1,2,3 already give the sharp interval of three ones. The second row has 3 ones when g=0 and 6 when g=1, so averages 4 of 8 as required. Both have a nonzero B, so both retain the aperiodic quotient clock. This is an additive control: a fair density may conceal two distinct fluctuation scales even at fixed radius. No conclusion about Rule 30 or the integer Gilbreath boundary follows.

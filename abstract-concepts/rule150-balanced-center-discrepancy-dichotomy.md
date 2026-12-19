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

## Sliding windows: the sharp coefficient doubles

The concurrent [prefix calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/a02e4be69071b7a5d231f669d2b297b213884898/abstract-concepts/rule150-bounded-versus-logarithmic-center-discrepancy.md) gives the same prefix criterion. A different question allows the interval to start anywhere. For each L let D⁺(L) and D⁻(L) be the supremum of the positive and negative signed discrepancy respectively over all intervals of length at most L. Both are
```
(|Delta|/3) log2 L + O_seed(1).
```
In particular the leading coefficient is twice the absolute prefix coefficient, not merely bounded above by doubling the prefix error at the two endpoints (which can be arbitrarily large).

To prove the uniform claim, take quotient indices n=q·2^k+r. Digit separation gives H(n)=H(r)+(-1)^k H(q). Across an interval of at most 2^k quotient packets, q either stays fixed or increases by one. Since H(q+1)-H(q)=3g(q)-1, the high-bit contribution has absolute value at most 2. The low-bit values range between -ceil(k/2) and floor(k/2), so the absolute difference is at most k+2. For either sign, start at the appropriate low-bit extremum and end at the opposite extremum, advancing to the next block if necessary to keep order. This takes at most 2^k packets and achieves the chosen signed difference k+O(1). Convert packets to sites by taking dyadic sizes directly above and below L/M; partial packets cost O(M). For the seed {1,2,3,5}, both positive and negative sliding-window discrepancy therefore have leading coefficient 1, against 1/2 for prefixes.

### Exact dyadic window envelope and first attainment

For k≥1, among intervals of at most 2^k *whole packets*, the signed extremes for the quotient sum H are exactly ±(k+1). Put B=2^k and G=floor(B/3) for even k, ceil(B/3) for odd k. The shortest lengths in quotient ticks attaining each sign are
```
              first +(k+1)      first -(k+1)
k even          B/2 + G            B - G
k odd           B - G              B/2 + G
```
For a general seed multiply the extreme values by Delta/3 and swap the signs when Delta<0. In particular for {1,2,3,5} there is no rescaling.

Proof: the unique minimum and maximum of the low k digit sum occur at the alternating strings with ones in even and odd positions respectively. Their numeric distance is G. At even k the minimum residue is smaller than the maximum; at odd k the order is reversed. Within one high block the discrepancy cannot exceed k. Crossing to an adjacent block requires the ending residue to be at most the starting one. Moving from the correct extremum to its opposite in decreasing residue order uses B−G ticks. It permits the full low difference k and a high contribution of magnitude 1 with the same sign. For the opposite sign, the high contribution can instead supply magnitude 2, but using both low extrema would violate the residue order. A loss of at least one is necessary. Equality costs exactly one bit flip among the two low strings; only their highest bit can reverse their order with one flip. Flipping it gives separation B/2−G, hence length B/2+G. Both high contributions are attainable by choosing the parity of v₂(q+1). This proves the bounds and the first-attainment claims. For k=0 the only nonempty length is one, with quotient extremes −1 and +2.

Brute enumeration over eight high blocks and all lengths up to B verified k=0–9; for k=1–6 the (positive, negative) first lengths are (1,2),(3,3),(5,7),(13,11),(21,27),(53,43).

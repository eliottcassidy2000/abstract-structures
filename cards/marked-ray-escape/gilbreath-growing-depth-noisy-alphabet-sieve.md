# Growing-depth prime rows resist approximate small alphabets as well

Extend the [growing-depth exact-height sieve](https://github.com/eliottcassidy2000/math/blob/fc6e82214b3a551cc9d66575a052f8e9247839a3/research/gilbreath_actual_prime_loglog_depth_small_alphabet_sieve_20261214.md) to clusters that may drift within a growing integer tolerance and allow exceptions. Write L=log X. For fixed ε>0,A≥1 suppose X^ε≤H≤X and X≤x≤2X. At any depth 1≤d≤0.1 log L, take P≤0.1 log L and k=ceil(4(A+2)(d+P+1)). Count starts with complete input contained in (x,x+H] where **all but at most ηk** of the k consecutive outputs are within distance L^θ of **some** set of P integer centers. Centers and exceptional locations may be chosen separately for each block. If θ≥0, η≥0 and
```
                  θ+(A+2)η ≤ 1/2,
```
the number of these starts is O_(ε,A)(H/L^A), uniformly in d,P. No prime-gap maximum or fixed sign word is assumed. For example the tolerance can be L^(1/4) with exception fraction 1/(4(A+2)). This is not a statement about an alphabet of residues modulo a fixed prime: actual near-height clustering is required.

## Counting the extra choices

Use the linked proof, cutting gaps at B=ceil(L^(A+2)) and setting s=d+k+1. The sH/B discarded-start bound is unchanged. All row heights on a bounded-gap block are in [0,B] (absolute differences of nonnegative values do not increase their maximum). Clip the integer centers into [0,B]; this cannot increase distances to any output. A catalog of P centers costs at most (B+1)^P. The set of exception locations costs at most 2^k; their actual values contribute at most (B+1)^(ηk). At each other location there are at most P(1+2 floor(L^θ)) choices. Overcount by applying that factor k times. Thus relative to the exact small-catalog bound, the normalized shape count gains only
```
     exp(O(k)) · L^[k(θ+(A+2)η)].
```
For each such prescribed word the newest-gap pivot still costs at most 2^d per output. The common translation of all gaps remains free; neither approximate heights nor exceptions remove that freedom. Hence the same uniform sieve and singular-factor average apply, and with the above additional factor their main term is bounded by
```
 H L^[(A+2)(d+P)−s + (1/2)k + .07k + o(s)].
```
Here the .07 factor is from dk log 2 and the o(s) is uniform as X→∞ with A,ε fixed, since all logarithms of the remaining multiplicative factors are O(s log log L). Because k≥4(A+2)(d+P+1), the exponent is ≤−A for sufficiently large X. The Selberg error is still H^(3/10) exp(O_A((log L)^2)) and is negligible; s=O_A(log L) also makes the discarded case negligible. This proves the claimed bound. The proof does not fix the cluster order or error locations before counting.

In particular, an approximate plateau that persists across a physical window would need many exceptions or extend outside this depth regime. For Gilbreath the key remaining step is to show that a surviving ancestry path really enforces such a near-height cluster on a band whose depth and length are accessible. This sieve does not derive that structural input; it gives an unconditional exclusion-in-density once the marked integer-height condition is supplied.

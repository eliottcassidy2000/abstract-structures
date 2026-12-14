# A coefficient-uniform larger sieve for cubic prime packets

[Heraclitus's fixed-shape bound](https://github.com/eliottcassidy2000/math/blob/d8d5fb5981479f1df2021e646e9d41d9f70901b0/research/heraclitus_polynomial_prime_packet_larger_sieve_start_bound_20261214.md) can be made uniform even when the cubic is chosen at the scale of the packet. The key is to keep the weaker information at bad primes, instead of just dropping them. This is a theorem about the number of starts for each chosen shape, not a union bound over shapes and not a maximum run length.

Let F(j)=a j³+b j²+c j+d have integer coefficients, with a≠0 and Δ=b²−3ac≠0. Take N consecutive parameter values whose first offset is their minimum, subtract that first offset, and seek positive translated starts greater than N for which all N labels are prime. Put H=max(2,log(2+|aΔ|)) and g=gcd(a,b,c), with H_g=max(2,log(2+|g|)). Uniformly in the parameter interval and coefficients, the bound is
```
#starts  ≪ N / [3 log N − log X − (5/4) log H − log H_g − O(1)]
```
for starts in any interval of width X≥2 whenever the bracket has a positive margin. The O(1) is absolute. For primitive nonconstant coefficients g=1 the last term is a constant. For example, primitive shapes varying with N and |aΔ|≤exp(N^η) have O_ε(N/log N) starts at X≤N^(3−5η/4−ε). Any polynomial bound on the coefficients gives only an O(log log N) loss.

## The exact loss accounts

If p≤N, the packet sees every parameter residue. Since all the translated labels exceed p, any start must avoid the negative image of F mod p. Let ν_p be the size of the complement. At p≥5 there are four possible nonempty cases, by the [quadratic and cubic image calculation](https://github.com/eliottcassidy2000/math/blob/61fb8037e90e5b4fa7e7b80223918d567dda2057/research/heraclitus_gilbreath_cubic_prime_wheel_complete_admissibility_20261214.md):
- For p∤aΔ, 1/ν_p=3/p+O(1/p²).
- If p∤a but p|Δ, there are no starts at a prime p≡2 mod 3 (the translated cube is a permutation). For p≡1 mod 3, ν_p=2(p−1)/3, losing only (3/2)/p against 3/p.
- If p|a and p∤b, ν_p=(p−1)/2, losing at most 1/p.
- If p|a,b,c, ν_p=p−1, losing at most 2/p. A nonconstant linear reduction is instead an outright obstruction.

Hence at any bad prime the reciprocal deficit below 3/p is bounded by
```
(1 + (1/2)·1_[p≡1 mod 3] + 1_[p|g])/p + O(1/p²).
```
All exceptional p are in the support of aΔ; in particular p|g implies p|a. Omit p=2,3. For integer B≠0 and Y=max(2,log(2+|B|)),
```
Σ_(p|B,p>Y) log(p)/p ≤ log|B|/Y ≤ 1.
```
Below Y the full weighted prime sum is log Y+O(1), and [the fixed-progression Mertens estimate](https://link.springer.com/article/10.1007/s40993-025-00640-y) for p≡1 mod 3 is (1/2)log Y+O(1). Applying these with B=aΔ and separately B=g yields the totals log H+(1/4)log H+log H_g+O(1). Thus Σ_(p≤N) log p/ν_p≥3 log N−(5/4)log H−log H_g−O(1).

Finish by the same pair-count larger sieve: if there are J starts in an interval of width X, at least J²/ν_p−J ordered unequal pairs coincide mod p. Each such pair can be charged total log p at most log X across all p dividing its difference. The resulting numerator is at most Σ_(p≤N) log p=O(N). A zero ν_p instead proves there are no starts. This includes consecutive-prime packets as a subset. It does not settle arbitrary varying-shape packets, fixed-small-prime plateaus, or Gilbreath.

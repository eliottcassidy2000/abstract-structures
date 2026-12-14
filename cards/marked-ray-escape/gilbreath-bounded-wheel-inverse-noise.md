# Exact noise amplification for the bounded multi-hole wheel

The [multi-hole rank calculation](https://github.com/eliottcassidy2000/math/blob/c0e56c33003abb2920230379314814fa94ed38ac/research/gilbreath_multi_hole_prime_gluing_rank_and_integral_stability_20261214.md) gives a unit Smith form and the noise norm of the full alphabet. For bounded numbers of movable labels there is a sharper, exact answer for its canonical square probe bank.

Let H have h holes. After discarding zero rows and columns use a,b≤h−1 as the left/right limits on occupied holes. Put l=h−a, and suppose l≤b. Index active rows by U⊆H with l≤|U|≤b, taking the left occupied labels to be H∖U. Index active columns by B in the same rank band, taking B as right occupied labels. Include the empty occupied category on each side as a reference. For an unknown right histogram x=(x₀,(x_B)), the raw readings satisfy
```
 y₀ = x₀+Σ_B x_B,
 y_U = y₀−Σ_{B⊇U} x_B.
```
This square bank is invertible, without a denominator. Möbius inversion gives
```
 x_B = Σ_{C⊇B, |C|≤b} (−1)^(|C|−|B|) (y₀−y_C),
 x₀ = y₀−Σ_B x_B.
```
The reference row’s absolute sum is
```
 A(h,l,b)= Σ_{k=l}^b binom(h,k) binom(k−1,l−1)
            + |1−Σ_{k=l}^b (−1)^(k−l) binom(h,k) binom(k−1,l−1)|.
```
If l>b the canonical bank is just the reference and the factor is 1.

Proof: the coefficient of y_C in x₀ is the alternating sum over subsets B⊆C of size ≥l, namely (−1)^(|C|−l) binom(|C|−1,l−1). The remaining reference coefficient is one minus their sum. Thus its row has the displayed absolute sum.

For every B of size k the row norm is exactly
```
 R_k = Σ_{j=0}^{b−k} binom(h−k,j) + |Σ_{j=0}^{b−k}(−1)^j binom(h−k,j)|.
```
Thus the sharp factor is max(A(h,l,b), max_{l≤k≤b} R_k). The norm is attained by a sign choice of bounded errors against a maximizing row. Tensoring independent complete prime category banks multiplies these exact factors. For the balanced-width band l=b the formula simplifies to max(2, 2 binom(h,l)−1), and the two-hole case gives 3. For the full alphabet l=1,b=h−1, it reduces to 2^h−1. These are worst-case arithmetic read errors, not a claim about noise on the prime tape.

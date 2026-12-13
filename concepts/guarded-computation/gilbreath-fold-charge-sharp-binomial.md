# Sharp fresh fold charge: a central binomial coefficient

For the fresh term in the [all-order fold ledger](https://github.com/eliottcassidy2000/abstract-structures/commit/08234bce361f5320763b011a45e20afb6e49027c), the optimal bound at every k≥2 is
```
|Δ_(a_1) ... Δ_(a_k) |z|| ≤ 2 binom(k−2, floor((k−2)/2)) min_i |a_i|.
```
Equal integer steps achieve equality with a suitable integer z. This sharp bound is for one fold's fresh term, not the inherited terms or a prime-array estimate.

Negating a step translates the base point and reverses a sign, so assume all steps are positive (a zero step proves the result trivially). Integrate the first difference along a shortest step of length a. The derivative of the absolute value away from zero is 2 times the nonnegative-half-line indicator minus one. The constant cancels after differencing in the remaining n=k−1 steps. At each integration point, that indicator on the Boolean subsets of the n remaining steps is increasing by inclusion.

For any monotone Boolean function on n marks, let q_j be the fraction of j-element subsets on which it is one. A uniformly random maximal chain proves q_j is nondecreasing. Represent (q_0,...,q_n) as a convex combination of constant-zero and threshold sequences 1_(j≥r), including the constant-one threshold. Its signed sum Σ_j (−1)^(n−j) binom(n,j) q_j therefore has absolute value at most max_(1≤r≤n) binom(n−1,r−1). Indeed the signed sum for threshold r is an alternating binomial tail, of magnitude binom(n−1,r−1); constant sequences have zero sum. Integrating this sharp bound over the shortest step proves the formula.

To attain it, take every step equal to a positive integer a and z=−ra. For almost every integration point strictly between 0 and a the positive-half-line test on the remaining marks is exactly |S|≥r. Take r−1=floor((k−2)/2). The local alternating signs enforce cancellation by levels, reducing the previous exponential bound by an order-sqrt(k) factor as k grows. No coincidence among actual prime drivers is assumed.

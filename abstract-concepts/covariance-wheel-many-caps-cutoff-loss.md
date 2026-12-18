# Several wheel caps lose at most one cutoff prime per separator

Extend the [two-cap missing-prime optimization](https://github.com/eliottcassidy2000/math/blob/faeeba3818652ccffbc75d02993b5348890ba253/research/hardy-littlewood-covariance-wheel-budget-one-prime-loss.md). Let A_1,…,A_m≥1 be caps on positive integers H_i, and optimize the weight of allowed primes omitted by the product ∏H_i. Let K be the largest length of the initial allowed-prime segment whose primorial is at most ∏A_i, and put R_K=Σ_(j>K)p_j^(−3). Then
```
R_K ≤ min over separate caps ≤ R_max(0,K−m+1).
```
In fact the first max(0,K−m+1) primes fit, with no gaps. The product-only lower bound is the same cardinality argument as for two caps.

For the split, the case K<m is trivial. Otherwise remove the last m−1 primes. Their log-size is at least (m−1) log p_(K−m+1). Pack the remaining primes consecutively into the boxes, moving on when the next prime would not fit. If the final box cannot fit everything, the first m−1 boxes each left waste strictly smaller than log p_(K−m+1). If the remaining stock cannot all fit in the final box, the original total would exceed the sum of all capacities minus (m−1) log p_(K−m+1), contradicting the removal. Taking the products gives the factorization.

The m−1 loss is exact as a uniform statement over allowed-prime lists and capacities. For any fixed m≥2 choose m distinct primes in [Y,(1+ε)Y], with 0<ε<1, and use an allowed list starting with these primes. Place its next prime above twice the product of these m primes. Set the first m−1 real caps to just below Y and the final cap to the m-prime primorial divided by their product. For sufficiently large Y this final cap is less than the product of the two smallest allowed primes (its size is O_m(Y)), but it is at least the largest of the chosen primes. Thus just one allowed prime may be packed, while K=m. Integer caps give the same example by taking the first m−1 all Y−1 and rounding the final cap upward.

For fixed m, and more generally m=o(X/log X) with X=log∏A_i, the error in the split model is lower order relative to the minimum R_K: the allowed-prime theorem gives K of order X/log X, p_(K−m+1) asymptotic to p_K, and the lost mass is O(m/X³). This optimizes the support functional only; it is not a multivariate covariance or arithmetic prime-count theorem.

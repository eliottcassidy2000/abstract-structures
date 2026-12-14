# Three legal antipodes in the near-quarter Erdős–Straus sieve

Extend the [two-target sieve](https://github.com/eliottcassidy2000/math/commit/ccbe9a02286bbb9aa2bf5546ebf590b95b88e8fa), using the [same short-window CRT estimate](https://github.com/eliottcassidy2000/math/commit/149465a8b9a3935fc96d4214045d24db0e34a24f). For any A>0 the exceptional constant can be taken to be any η<C(A+2 min(A,1)), with the same C and exceptional bound O(X exp(−η(log log X)^2)). Thus for A≤1 the new coefficient is three times the single-target coefficient (as a strict threshold). This remains an almost-all short-window assertion.

For prime p≡1 mod 4 and residual m≡3 mod 4 with 0<m≤(log X)^A, put x=(p+m)/4. If an auxiliary prime q divides x, use complementary factors
```
F = p^i x q,   G = p^(2−i) x/q,    i∈{0,1,2}.
```
Their product is (px)^2. If q≡−p^(1−i) mod m, then each is −px mod m (for G substitute the congruence into G=q^−1 p^(2−i)x mod m). Hence y=(px+F)/m and z=(px+G)/m are integers and solve the required equation. Both exceed x since p>m. This supplies exactly the three targets −p,−1,−p^−1 for these three complementary factorizations. Small primes p≡3 mod 4 are handled as in the baseline.

For the sieve fix a<min(A,1), put B=(log X)^a and stratify into cells r modulo the lcm T of odd integers ≤B. On the small residuals keep all three targets, and on the rest keep only −1. In a coprime cell the two possible losses are r≡1 mod m (when all three targets coincide) and r²≡1 mod m (when the outer targets coincide). The total weighted deficit is bounded above by
```
2 Σ_(m≤B, m|r−1) 1/φ(m) + Σ_(m≤B, m|r²−1) 1/φ(m).
```
The positive probabilities for an odd prime ℓ≤B to divide r−1 or r²−1 under uniform r mod T are respectively 1/ℓ and 2/ℓ. Across distinct primes the events in either family are independent. The moment argument in the two-target sieve is unchanged: the small-prime contribution to each divisor sum is O(log K), K=(log log X)^2, and for the remaining primes the exponential moment of K times their reciprocal sum stays O(1) even with probability 2/ℓ. Therefore the cells with weighted deficit >δ log log X have proportion exp(−Ω((log log X)^2 log log log X)). On all other cells use the same upper Bonferroni estimate: for each large auxiliary q the forbidden roots for distinct residuals are distinct, and within one residual count its distinct target classes rather than counting coincident targets twice. With the same prime interval and uniform estimates, its main expectation is at least ((1−ε)(C(A+2a)−δ)+o(1))(log log X)^2. As in the two-target proof, CRT remainder cost is X^o(1) because T=X^o(1). Let ε,δ decrease and a approach min(A,1) to obtain any strict constant claimed.

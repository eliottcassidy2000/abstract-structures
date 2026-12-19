# The exact local conversion between Erdős 367 and 935

Let B(m) be the powerful part, P_k(n)=∏_{0≤i<k}B(n+i), and Q_k(n)=B(∏_{0≤i<k}(n+i)). The weak upper question for [367](https://github.com/google-deepmind/formal-conjectures/issues/695) concerns P; the linked [935 upper statement in Lean](https://github.com/Foundation-0/math0/blob/feat/abc-erdos-closures-and-sharpened-bound/studies/abc-erdos-closures/lean/Erdos935FromAbc.lean) concerns Q with k=ℓ+1. In the linked development that upper theorem takes FCAbc explicitly; the Pell lower statement does not.

The exact strongest uniform comparison is
```
1 ≤ Q_k(n)/P_k(n) ≤ C_k,
C_k = ∏_{p<k} p^[ceil(k/p) − floor(ceil(k/p)/p)].
```
The upper endpoint is attained on infinitely many n (in fact on a nonempty periodic set). For k=2,…,10 the constants are 1, 2, 18, 36, 900, 900, 44100, 88200, 264600.

Proof. Fix p. Count c multiples of p in the block, and let b be the number of them divisible by p². If c<2 then the ratio has exponent 0: either there is no p, or its full valuation is treated identically on both sides. Otherwise it has exponent c−b, counting exactly the individual valuation-one terms. The p-multiples form c consecutive indices on their own rail, so b≥floor(c/p), and c≤ceil(k/p). Since c−floor(c/p) is nondecreasing, this proves the asserted bound and shows why p≥k does not contribute. To attain it, first choose a phase modulo p with maximal c (at least two for p<k). Among the lifts modulo p² the consecutive p-multiple indices run through every possible starting slot modulo p, so a phase with minimal b exists. Combine these local witnesses by CRT. This is the marked local/gluing move of the [squareclass atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/dominant-monomial-squareclasses/README.md), but all probabilities and exponents here are elementary.

In fact the entire ratio has a finite exactly computable distribution over n modulo ∏_{p<k}p². Independently at each p, draw c=floor(k/p)+Bernoulli((k mod p)/p). Conditional on c, draw b=floor(c/p)+Bernoulli((c mod p)/p). Its contribution is p^(c−b) if c≥2 and 1 otherwise. Direct replay checked 117,314 prime-square phases for 2≤k≤48. The local law eliminates any separate analytic obstruction from shared primes.

## Cost as the window grows
Put K=k−1. Write ceil(k/p)=floor(K/p)+1, then floor(ceil(k/p)/p)=floor((K+p)/p²). Start from Legendre's formula for log(K!). Compared with floor(K/p²) the last floor differs by 1 at most and only at p≤√K+1. This gives
```
log C_k = log(K!) + θ(K)
  − Σ_p [2 floor(K/p²) + Σ_{j≥3} floor(K/p^j)] log p
  + O(√K log K).
```
The prime sum divided by K converges to Σ_p (2/p² + 1/[p²(p−1)]) log p by dominated convergence. Stirling and the prime number theorem give log C_k = k log k − c k + o(k) with that positive constant c. In particular the fixed-k equivalence does not permit treating the sharp factor as fixed when the window grows.

Consequences: the two weak fixed-window upper questions are equivalent unconditionally, and so are failure of their O(n²) bounds at corresponding k. No new radical inequality follows. The exact remaining obligation is to control contributions from repeatedly dividing primes in the individual terms, even after every coincident-prime cost above has been removed. For the linked source, the upper proof uses the abc-dependent radical input; this note does not independently verify the imported abc result.

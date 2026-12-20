# A sliding-window factorial maximal tail for Erdős #935

The [factorial tail](https://github.com/eliottcassidy2000/math/blob/975dba5bc6c9c04ee43337ca45ce4411808959d7/research/erdos935-maximal-square-loss-factorial-tail.md) treats different widths in dyadic bands. A single sliding window of length K suffices. This removes the logarithm from its exceptional-set estimate, without a pointwise conclusion.

For X≤n<2X and K≤k≤X, let B(n,k) be the total logarithmic valuation mass in the k-site product of primes p>k occurring to exponent at least two. For fixed β,η>0 and integer r≥2, uniformly for X^β≤K≤X,
```
#{n : some K≤k≤X has B(n,k)>ηk}
  ≪_(β,η,r) X/K^r + X^(r/(r+1)).
```
As before one can take the minimum with the first-moment O(X/K) bound.

## Proof

Use the uncentered interval maximal operator M on the integers. For nonnegative f, the inequality #`{Mf>λ}` ≪ λ⁻¹ Σ f follows by selecting a disjoint family of largest-first witness intervals whose triple enlargements cover the original family. For finite-support f and fixed positive λ all witnesses can be limited to finitely many intervals. We will also use (Mg)^r≤M(g^r) by Jensen.

Write Y=X^(1/(r+1)). For p>max(Y,K), put its log-valuation mass at its actual site j, setting it to zero unless p² divides j, and denote the summed mass by F(j), supported on 1≤j≤3X. Its total is O(X/max(Y,K)): count multiples of all p^e for e≥2, using v·1[v≥2]≤2 Σ_(e≥2)1[v≥e], and the elementary bound Σ_(p>Z) log p/p² ≪1/Z from Chebyshev's prime estimate. Since p>k can divide at most one site, the corresponding slice of B(n,k)/k is bounded by MF(n). The exceptional count for this slice is O_η(X/Y), with no width union.

For the other slice, marks are primes K<p≤Y with p² dividing a site. Let H(j) count all marks at site j, supported in 1≤j≤3X, and N(m)=Σ_(m≤j<m+K) H(j). Each prime appears at most once in N(m), so its falling factorial (N(m))_r counts ordered distinct marked primes. Set g(m)=(N(m)−r+1)_+. For all n,k, each site of [n,n+k−1] lies in exactly K length-K windows whose starts are in J=[n−K+1,n+k−1], an interval containing n. By nonnegativity,
```
  (1/k) Σ_[n,n+k−1] H(j)
  ≤ (1/(kK)) Σ_J N(m)
  ≤ (2/K)[r−1+Mg(n)].
```
The log valuation contributed by any mark is at most log(3X). The baseline term O_r(log X/K) is o(1) uniformly. Thus B(n,k)>ηk from this slice (with η/2 in the preceding split) forces Mg(n)≫_η K/log X. The maximal operator and g^r≤(N)_r give the bound
```
 ≪_(η,r) (log X/K)^r Σ_m (N(m))_r .
```
Expand by prime tuples and one offset per prime. There are K^r offset lists per tuple. Each list specifies one CRT class modulo ∏p_i². Since the starting interval for m has length O(X), this yields
```
 Σ_m (N(m))_r
   ≪ K^r [ X (Σ_(p>K) p^−2)^r + π(Y)^r ].
```
When K≤Y, use Σ_(p>K)p⁻²≪1/(K log K), π(Y)≪Y/log Y, and both logarithms comparable to log X. This gives O_(β,η,r)(X/K^r+Y^r). For K>Y this slice is empty. Combine the two estimates using Y^r=X/Y.

The subtraction r−1 is essential to the argument: without it, the moment counts a single square r times and loses the power K^−r. Sliding windows preserve named sites and ask for a large total at *some* width without charging the same start repeatedly. This bound addresses only the large-square loss and does not solve the all-starts Erdős statement.

## Older archive comparisons

- [Fixed-denominator Ferrers menus](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/07-reflections/lrc-fixed-n-ferrers-interval-menu-s525.md): choose a window or observation scale first, then prove it covers all the requested large-scale observations without erasing the pins.
- [Cyclotomic seam gluing](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/research/koizumi-prime-power-cover-cyclotomic-seam-gluing.md): retain named intersections rather than aggregate counts; here it matters that one prime cannot supply two marks in one K-window.
- [Lonely Runner marked support gates](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/07-reflections/lrc14-marked-ladder-support-gate.md): count distinct blockers behind a bad event; the size of the scalar shadow alone cannot tell a single blocker from r independent ones.

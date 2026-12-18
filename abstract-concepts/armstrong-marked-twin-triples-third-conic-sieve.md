# Marked Armstrong twin triples: average away the collision primes

Let R=√X. Count two-digit Armstrong primes n≤X, in any radix, such that n+s and n+h are also prime, for s∈{−2,2} and 3≤h≤H. The total over h is
```
O(H √X / (log X)^(2/3)).
```
The constant is absolute and the range for h starts at the marked member; a bounded endpoint shift of the width has no effect. This improves the loss from erasing the Armstrong-marked twin slots of the prime triangle. It is not an asymptotic for the triples left after erasure.

## Third conic and the exceptional packet

Use [Gauss's two-conic setup](https://github.com/eliottcassidy2000/math/blob/b84890a80f584f96214e5078ef47d4f271e82d89/research/armstrong-twin-sector-two-dimensional-conic-sieve.md) with n=f(a,t)=a²+(at+1)² and at≤R. If either a or t is below K, keep only f primality. The established averaged fiber bound, summed over h, is O(H[R log(2K)/log R+R^(3/4)]).

For larger smaller coordinate A, use dyadic rectangles of area O(R) and short side A. For p≥11 not dividing h(h−s), the transformation c=at+1, on a≠0, gives three pairwise disjoint conics a²+c²=0,−s,−h. The first gives 2(p−1) points if p splits and none if inert. The other two each give p+O(1), by the norm count after excluding a=0. Thus the union has density at least (4/p+O(p^-2)) on split primes and (2/p+O(p^-2)) on inert primes. The excluded a=0 slice can only increase this density. At the exceptional primes we simply impose no sieve condition. The upper-sieve product is at most
```
(log z)^(-3) G(h)G(h−s),    G(u)=∏_(p≥11,p|u)(1+C/p)
```
for an absolute C. Indeed the full comparison product has dimension 3 by Mertens in mod 4; deleting any one prime loses at most 1+C/p. The hypotheses of the upper fundamental lemma are uniform: the density product bound on short prime ranges follows from the full nonexceptional majorant, or one may separately restrict all tests to a≠0 to use precisely that majorant. The number of residue classes modulo squarefree d is O(5^ω(d)d), so the same rectangle remainder proof (with p≥11 and level a sufficiently small power of A) gives O(R A^-1/2). Both companions exceed the sieve cutoff for large A. A box therefore contributes O(R G(h)G(h−s)/(log A)^3 + R A^-1/2). Sum over the dyadic A≥K to get O(R G(h)G(h−s)/(log K)^2 + R K^-1/2).

For the collision factor, expand G(u)^2 as Σ_(d|u) b_d with b_d≥0 multiplicative on squarefree d and b_p=O(1/p). Since Σ b_d/d converges, Σ_(1≤u≤H+2)G(u)^2=O(H+2). Cauchy gives Σ_(3≤h≤H)G(h)G(h−s)=O(H) uniformly in H≥3; h−s is never zero. No distribution of a moving interval of shifts is used. Now take log K=(log R)^(1/3). Both the fiber bound and the summed three-conic bound have order H R/(log R)^(2/3).

The generic p-adic packet is visibly three disjoint conics, while the only potentially merging conics occur at primes dividing a pairwise shift difference. The mean-square divisor expansion pays for those primes without replacing the local packet by an unweighted count. This is an upper sieve only; it supplies neither positive mass nor signed cancellation.

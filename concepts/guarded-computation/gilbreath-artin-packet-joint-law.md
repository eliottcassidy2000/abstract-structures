# Artin-thinned reset shapes: the conditional joint law

Input: [Hooley-conditional thinning and cutoff correction](https://github.com/eliottcassidy2000/math/commit/570e1c10b8e2c866aa09acb7e0e1a9623540221d). Keep its notation: k tends to infinity, u is the penultimate edit parameter, w the odd terminal offset parameter, and A the density of primes for which 2 is primitive. Use the same GRH hypothesis. This samples admissible shapes, not occurrences on consecutive primes.

Normalize x=u/k and y=w/(2k²). Among admissible two-edit shapes (x,y) converges to uniform area on 0<x<1, 0<y<x². In particular x has density 3x², y has density 3(1−√y) on (0,1), and y/x² is uniform on (0,1) independently of x. Integration gives E[y]=3/10.

Also mark Θ=0 if w has no Artin-prime factor above k, and otherwise Θ=log q/log k for the largest such factor. The joint limit factors: Θ is independent of (x,y), and its law is
```
Pr(Θ=0)=2^(-A)/B(A)
density(Θ=t)=A(2−t)^(-A)/(t B(A)), 1<t<2,
B(A)=2^(-A)+A∫_1^2 (2−t)^(-A)dt/t.
```
Two such factors are negligible, including multiplicities.

Proof: the source obtains its counting asymptotic for S_k(c k²) uniformly on compact positive c-intervals. Restricting to q with log q/log k in a compact subinterval of (1,2) replaces the factor B(A) by the corresponding integral; no such q replaces it by 2^(-A). In each case the same constant multiplies c, so differencing at endpoints gives linear y-mass. The asymptotic for the other mark v=2u−1 gives uniform x-mass on compact subintervals of (0,1). Combine the two on rectangles inside y<x², then approximate the curved boundary by finitely many rectangles. The strips x≤η or y≤η can be discarded by first bounding them by counts for y≤η; their limiting masses tend to zero as η decreases to zero. Endpoints of Θ are controlled by the source truncation bound near 2 and its reciprocal-prime estimate near 1. The extra veto at k+1 costs O(k²), lower order than k³/(log k)^(2A). Normalize by area 1/3 and B(A). The two marginal densities follow from the slice lengths. The missed-prime correction changes the shape count and the extra mark, not the normalized location under the parabola.

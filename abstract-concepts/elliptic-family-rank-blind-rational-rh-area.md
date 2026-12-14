# A rank-blind rational RH test for any finite elliptic family

Extend [the finite-family area test](https://github.com/eliottcassidy2000/math/blob/5964c1c86a1b12acea4ef40868275f5f84db479a/research/hadamard_gilbreath_finite_elliptic_family_single_rational_rh_sign_20261214.md). There is no need to know any rank or even to distinguish CM and non-CM curves. Fix any integer-valued c(p) tending to infinity with c(p)=p^o(1), for example the bit length of the bit length of p. The same c works for every fixed finite family E_1,...,E_d over Q. All their elliptic RHs hold if and only if

    sum_(p<=X common good) (sum_i a_(i,p) + c(p)) (X−p)/p >= 0

for all sufficiently large good-prime knots. No uniform onset over families is asserted. The knots n^4 also suffice.

## Why the counterterm works

Under RH for one curve, the normalized log-weighted prime area is O(log X), with a constant allowed to depend on the curve. Indeed the logarithmic derivative and the kernel have a double pole at the central point if its analytic rank is positive, giving a linear polynomial in log X. All other zero residues are bounded in total by the square decay of the kernel, as in the [full-prefix proof](https://github.com/eliottcassidy2000/math/blob/3e7c8946b97cea69d8675d4c5196656b2dbc5cb5/research/hadamard_gilbreath_quintic_rational_wheel_rh_prime_knots_20261214.md). For prime squares, the Hasse eigenvalue bound alone gives a contribution at most 2 sum_(p<=sqrt(X)) log(p)/p = O(log X); higher powers are absolutely bounded. The twice-partial-summation formula in that proof then bounds the absolute value of the normalized unweighted area by O(log log X). This part does not need Sato–Tate or even a second-moment asymptotic.

In contrast, the extra normalized area divided by log log X tends to infinity. For any A, eventually c(p)>=A; restrict the sum to those primes p<=X/2, where 1−p/X>=1/2. Mertens yields a lower bound (A/2)log log X+O_A(1). So the entire family eventually passes under its RHs, regardless of its ranks.

## Why it cannot mask a zero

The prime Dirichlet series of c(p)/p is absolutely convergent on Re(u)>0, so it cannot erase an off-line logarithmic singularity of the product of the elliptic L-functions. All zero multiplicities add. The Mellin kernel 1/[u(u+1)] is nonzero there and positive on the positive real axis. Landau's argument for eventual nonnegativity therefore forces no such singularity, exactly as in the linked family proof. A bounded lower bound after dividing by X is enough, because adding a constant contributes only a pole at u=0.

For the quartic-grid claim, c(p)=p^o(1) is O(sqrt(p)); the hinge coefficients are still O(p^(-1/2)). Hence [the chord estimate](bring-rational-area-quartic-interpolation.md) still applies verbatim. This is one rank-blind test for every fixed finite family, not a proof of its signs or a simultaneous test on an infinite family.

# Fixed prime origins expire using only the odd sibling charges

The [all-finite-budgets expiration theorem](https://github.com/eliottcassidy2000/math/blob/8b9fa5aa4d1c6bc75cdd96eef3f1e0b5f99c75b7/research/gilbreath_prime_origins_all_finite_budgets_expire_20261214.md) used zero in the full integer difference array. Its conclusion in fact holds with every sibling toll replaced by just its parity, on the half-gap tape of the odd primes. This does not count the separate initial gap at 2.

Write b_i=(p_(i+1)−p_i)/2 mod 2 for odd primes and P=1+S over F2. Fix an initial column j and a number K of allowed odd charges. Then at all sufficiently large depths, **every path from j skips more than K odd siblings**. The stronger statement is true from any fixed cell in the half-gap triangle, not just the top. In integer units the parity certificate is a lower bound on all skipped heights without any global height cap.

Proof: an eventually zero parity column at c implies P^τ b is identically zero to its right at some row τ, since the successive outputs of the column are the triangular, invertible Pascal transform of that row tail. Apply P^(M−τ) for a power of two M≥max(τ,1). Then b_(i+M)=b_i eventually, so the residue classes of odd primes modulo 4 are eventually periodic with period dividing 2M. Arbitrarily long strings in one class and infinitely many primes in the other exclude this, by the [same prime-string input](https://doi.org/10.1112/S0024610799007863) as in the original proof. In fact no parity column is eventually constant of either color: an all-one output tail would invert to a one followed by all zeros at row τ, since a binomial edge sum of that single leading one is always one. Drop that leading site and apply the same argument.

If arbitrarily deep paths from a fixed cell each skip at most K odd siblings, the finitely branching subtree of affordable prefixes contains an infinite path. It makes only finitely many left steps (its starting column is finite) and only finitely many positive charges. Its eventual vertical tail skips zeros in a single parity column, a contradiction.

## Exact finite bit-only comparison

The charge on an edge is xor(parent bit, child bit), since the child bit is xor of the two parent bits. Thus the least odd-sibling toll is exactly the fewest color changes on a monotone route, not the number of times the route touches an odd site. This is the four-vertex XOR chart applied with the chosen parent marked. For any fixed finite origin set, ordinary min-plus on the Pascal bits can certify a simultaneous deadline without calculating any magnitude above one. Moreover every path to a fixed endpoint has the same toll parity, namely xor of the two endpoint bits. This gives a free parity rounding of any lower estimate for the least toll.

This strengthens the type of certificate for fixed-origin expiration. It does not give a deadline uniform in the origin or stop a changing origin with a growing gap budget.


## Computable terminal certificate from a fixed initial prefix

[Finite-prefix terminal toll](https://github.com/eliottcassidy2000/math/blob/90f20a376d4f974e224314245d11cc6fcb11920d/research/gilbreath_terminal_finite_prefix_uniform_budget_certificate_20261214.md): for dyadic P,M, let W be the minimum reverse Pascal weight of a length-M window in any of the P phases of the first 2PM prime labels. Every later path with r<P right-end deletions and H odd sibling tolls satisfies H+r+1≥W. Only the phase named by the target is inverted; a single aligned dyadic half detects sparse moving Lucas columns after the one possible borrow. At P=32,M=1024 the certificate excludes toll below 406 for all later paths to any of the last 32 gaps. This does not bound middle origins or growing terminal heights.

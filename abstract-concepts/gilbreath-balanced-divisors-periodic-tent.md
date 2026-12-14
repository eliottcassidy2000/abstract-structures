# Factor selection replaces a fixed tent floor

A normalized periodic unit-step walk moving from floor L up to cap K and back has mass (K−L)(K+L). Closing one lap modulo a squarefree odd wheel assigns each prime to one of those factors. For the closest complementary divisors Q<R of the wheel product, choose L=(R−Q)/2 and K=(R+Q)/2. This exactly minimizes the cap among single tents, and the floor is a unit modulo the wheel.

The position reads on the two sides are translates of opposite triangular numbers. Their two quadratic discriminants have fixed sum 2+8L². When this sum vanishes, −1 is automatically a square at that prime, which is precisely the condition that still allows two nonresidues. Otherwise the quadratic count gives a common phase (check 3 and 5 separately); CRT combines phases. This is an exact bridge from height control to balanced factorization, with the position offset retained separately from the period mass.

[Proof and caps](https://github.com/eliottcassidy2000/math/blob/d59b98cd3a4fa43a8525425a4d5e2421a7de437d/research/gilbreath_balanced_divisor_optimal_single_periodic_tent_20261214.md). It optimizes one tent only, not a general unit-step wheel walk; raising L also raises the staying bill from 2 to L+1. The wheel tape is not a prime sequence or a wall certificate.

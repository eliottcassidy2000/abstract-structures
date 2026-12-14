# One shared translation reduces the admissible-box cost to subpower

The [robust mixed-strip boxes](https://github.com/eliottcassidy2000/math/blob/f93e7ed4efe78399dcd0d924c0b3cfa42dd01d98/research/gilbreath_mixed_strip_robust_boxes_and_polynomial_admissibility_20261214.md) need all n boxes to contain a wheel survivor. We choose the common origin of the wheel, rather than demanding that every phase works. This turns the worst Jacobsthal gap into a high-moment estimate.

**For every fixed ε>0**, there is an all-prime admissible word with the prescribed mixed ternary and binary tapes and full-gap cap

    B ≤ B₀ + O_ε(M n^ε log(2n) (1+h)),

where M=3·2^s, B₀ is Gauss's minimum cap without admissibility, and h is the longest directed chain of comparisons. The constant is uniform in the prescribed tapes and in s≥1. The span analog is S₀+O_ε(M n^ε log(2n) (1+Σ_i(1+2h_i))). For the previously defined random mixed tape, h=O(log n) almost surely, giving O_ε(M n^ε log² n) admissible cap. Taking ε smaller absorbs the logs into any prescribed positive power of n; this is not a logarithmic cap.

## Select a shared phase before choosing individual labels

Let W be the product of primes at most n not dividing M, P=φ(W)/W, and let K≥1/P be the number of slots per box. Compute robust base labels z_i using this K. Simultaneously translate them by M T, with T uniform mod W. At any one site i, the admissible choices in z_i+M T+M{0,…,K−1} are exactly the wheel units in an interval of K consecutive residues after multiplying by M^(−1) modulo W. Its starting point is uniform. The boxes need not be independent: all use the same T.

By the even k-th moment estimate of [Montgomery and Vaughan](https://annals.math.princeton.edu/1986/123-2/p04) (also [Montgomery's equation (16)](https://hrj.episciences.org/168/pdf#page=6)), the fraction of phases in which this particular box is empty is at most C_k(KP)^(−k/2), provided 1/P≤K≤W. For fixed ε choose even k>2/ε and K=ceil(A_k n^ε/P). A union bound over the n boxes leaves a positive proportion of simultaneous good phases (indeed 1−O_k(n^(1−εk/2)) for fixed A_k). For the finitely many small n, or K>W, take the full wheel if needed and enlarge the constant. Here P^(-1)=O(log(2n)); removing 2 and 3 from the wheel only helps. Any common translation leaves both mandatory residue tapes and the robust base gap word unchanged.

Once a common phase is chosen, pick any surviving point in each box. The robust signs and positivity remain valid. Each corrected label avoids all primes through n simultaneously, and larger primes cannot be saturated. The exact robust box formula pays at most 2M(K−1)(1+h) on the cap. No uniform per-phase short-gap claim is used. Dickson would realize the same resulting gap word consecutively by the already established private-CRT completion; without Dickson the conclusion is integer admissibility.

## Transfer principle

In a finite clock, when all marked queries have the same separately controlled rejection measure after transport, a single shared phase can serve every query if the total exceptional measure is less than one. This is the same methodological split as the [marked gap-tape/Pascal comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/896f33a620da0c9eb3c59242465803be1473b447/cards/marked-ray-escape/gilbreath-mixed-tape-golden-cap-law.md): the binary and ternary registers stay named, but their magnitude budget is a third quantity to optimize. None of these arguments controls the actual historical Gilbreath wall.

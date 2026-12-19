# The small Rule 90 distance cells give a zeta ratio at negative orders

The [stabilized totient census](https://github.com/eliottcassidy2000/math/blob/7eb14df1e73ffa2e1a23749168054b91e9e0eea9/research/rule90-distance-exact-small-box-multiplicities.md) yields a negative-moment limit complementary to the [integer positive-order carry matrices](https://github.com/eliottcassidy2000/abstract-structures/blob/681aad501090806c63f65c5f6aaf26aa90f1387a/abstract-concepts/rule90-strip-distance-all-integer-moments-and-largest-cell.md).

Let μ be the half-strip distance law, and let Z_q(n)=Σ_I μ(I)^q over its level-n dyadic cells. For **every s>2**,

    3^(−sn) Z_(−s)(n) → ζ(s−1)/ζ(s).

The difference from the limiting ratio is nonnegative and at most (n+1)^(2−s)/(s−2). At s=2 the normalized moment instead diverges, but subexponentially. Consequently for every real q≤−2 the negative-order dimension is

    D_q = q/(q−1) · log₂ 3.

## Why the finite-depth small masses suffice

Write N_n(k) for the number of mass-k/3^n cells. The backward shear representation starts from (1,0). One child remains there, the other enters (1,1), from which the two addition moves generate each positive coprime pair exactly once in the infinite tree (subtract the smaller coordinate to invert). Hence N_n(1)=1; for k≥2, N_n(k) counts the positive coprime pairs with sum k that can be reached in at most n−1 steps from (1,1). It is nondecreasing in n, at most φ(k), and equals φ(k) for k≤n+1 since each addition raises the sum by at least one.

The normalized negative moment is Σ_k N_n(k)/k^s. For s>2 replace the counts by their eventual φ(k) at cost bounded by Σ_{k>n+1} k^(1−s), giving the stated error by integration. The identity Σ φ(k)/k^s=ζ(s−1)/ζ(s) follows from Σ_{d|k} φ(d)=k and absolute convergence. At s=2 the eventually included partial sums diverge, by the same series identity as s decreases to 2. But every numerator is at most F_(n+2), so Σ_{k≤F_(n+2)} φ(k)/k² = O(n+1). Thus the critical normalized moment has zero exponential rate as well.

Equivalently, if a level-n cell is sampled with weight μ(I)^(−s), for s>2 its mass numerator converges in total variation to the law proportional to φ(k)/k^s. Given a numerator k≥2 and sufficient depth, each one of the φ(k) ordered coprime splittings k=a+b is equally likely. The most geometrically dilute cells therefore stabilize in a different way than the Fibonacci-maximal cell. This is a distribution over public additive spatial cells, not a claim about Rule 30 or prime-input Gilbreath.

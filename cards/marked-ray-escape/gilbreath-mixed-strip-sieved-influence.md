# Sieve the influence as well as the supply

The [three-wheel box construction](https://github.com/eliottcassidy2000/math/blob/377fbb8a5508402b05201dc988cd9a014e3ac3b7/research/gilbreath_mixed_strip_polylogarithmic_boxes_three_wheel_sieve_20261214.md) improves the [common-translation proof](https://github.com/eliottcassidy2000/abstract-structures/blob/312ee9d82ff718fd52f80610be761c3f6c62df74/cards/marked-ray-escape/gilbreath-mixed-strip-subpower-admissibility-overhead.md) to polylogarithmic width. Its quantitative bound can be sharpened to

    K = O(log²(2n) · (log log(3n))²).

This holds even for arbitrary box starts. The trick: a middle prime cannot influence every raw slot in its residue class; count only slots surviving the already fixed small-prime sieve.

## Uniform influence along one progression

Choose y=c√K for a sufficiently small fixed c. Let S be the exact slots surviving primes ≤y, other than primes dividing M=3·2^s. The [quantitative Jacobsthal theorem](https://doi.org/10.1515/dema-1978-0121) gives |S| ≫ K/log² K for every small-prime translation. Condition on that translation. For y<p≤K^(3/4), a single p-residue intersects the box in a progression of length L=K/p+O(1) ≫ K^(1/4). All small primes used are coprime to p. In the progression parameter they again forbid one class each. Sieve only through z=K^(1/32), excluding 2 and 3. The [one-dimensional upper linear sieve](https://www.impan.pl/shop/publication/transaction/download/product/102606?download.pdf=), for example at level K^(1/8), gives

    |S ∩ {j≡a mod p}| ≪ K/(p log K).

Indeed the upper sieve main term is O(L/log z), and the total O(1) residue remainders are O(K^(1/8)), negligible compared with L/log z. This holds uniformly in a, p and in every fixed configuration of the small primes. Thus changing the forbidden residue of p changes the surviving count by O(K/(p log K)). For p>K^(3/4) use the old O(K/p) bound.

## Concentration with the smaller influence

By Chebyshev and dyadic summation the sum of squared middle-prime changes is

    O(K²/(y log³ K) + K^(5/4)) = O(K²/(y log³ K)).

The conditional expectation after the middle primes is still ≫K/log² K by Mertens. The bounded-differences estimate now bounds loss of a fixed fraction of this mean by exp(−c' y/log K), instead of exp(−c' y/log³ K). In the final one-hit stage, retain the same negative-association bound exp(−c'' K/(log K log n)). In a fixed box the prime coordinates are independent before conditioning, as each is transported by the common uniform wheel translation; no independence between boxes is needed.

Take K to be a sufficiently large constant times log²(2n)(log log(3n))². The first exponent is at least a large constant times log n, and the second is larger than log n by a factor tending to infinity. The union bound covers the n boxes. Then choose within each box as in the robust construction. The cap overhead is O(M(1+h)K) with h the longest directed comparison path. The result is admissibility of an integer word, not a consecutive-prime occurrence or a bound on the full Gilbreath wall.

The general lesson is to condition before charging a change to a marked comparison: the right budget is the number of live slots one prime can still affect, not the number of raw slots it nominally touches.

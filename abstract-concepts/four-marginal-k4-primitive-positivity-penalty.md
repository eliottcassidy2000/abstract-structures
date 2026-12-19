# Four marginal phase resets: unbounded primitive positivity corrections

Extend the [four-modulus K4 example](https://github.com/eliottcassidy2000/math/blob/a3dd4379782ecada56eabbcf7f56fc8906569b4d/research/cauchy-marked-tower-four-modulus-phase-reset-obstruction.md). This is not dilation and uses only four marginal resets, whereas the [five-modulus primitive construction](https://github.com/eliottcassidy2000/math/blob/ceb6aa79957578248b5ce0d2e9d1b9c3bdcc2bbe/research/weil-marked-tower-primitive-five-modulus-unbounded-reset-penalty.md) uses five.

**Theorem.** Put six distinct odd prime labels on the edges of K4, let m_v be the product at vertex v, and let p<q be the two smallest labels. The four moduli have gcd one. The number of phase units above the root-count lower bound lies between 2p and p+q−2. When q=p+2 it is exactly 2p. In particular arbitrarily large primitive additive gaps occur with four marginals (the smallest possible number, by the three-modulus theorem in the cited note). The unboundedness does not assume infinitely many twin primes.

Let [a]=1+x+...+x^(a−1). For the fiberwise nonnegative phase reset, the root polynomial is L=lcm_v [m_v]. No root of order greater than one occurs in three vertex moduli; common roots of two are precisely those from their edge prime. Thus
```
L = (product_v [m_v]) / (product_edges [p_edge])
  = (1-x)^2 (product_v (1-x^m_v)) / (product_edges (1-x^p_edge)).
```
The additional number of phase units equals the least degree r of a nonzero real polynomial Q with LQ coefficientwise nonnegative. Trim leading zero powers of x, rescale to Q(0)=1, and symmetrize the coefficients with their reverse, using the reciprocity of L. This preserves nonnegativity and degree (both endpoints were positive). Normalize again so the endpoints are one. Let a_j=[x^j]Q, extended by zero, and let s_j=a_j−a_(j−1), so s_0=1. Through degree p−1, L has the same series as (1−x)^2. Therefore s_j≥s_(j−1) for 1≤j≤p−1. All these slopes are at least one. If r<p−1 the coefficient slope at r+1 contradicts this. If p−1≤r≤2p−3, reciprocity pairs the slope at p−1 with the opposite slope at r−p+2, still within 1,...,p−1. This is impossible.

At r=2p−2 the coefficient of LQ at p is 1−2s_(p−1)<0. At r=2p−1 the slope at p is zero, so the coefficient at p is 1−s_(p−1). For nonnegativity all preceding slopes are forced to one. At p+1 the slope is −1, and the coefficient is −1+(s_1−s_0)=−1. In these computations only the smallest geometric denominator has begun contributing, since q≥p+2 and all vertex moduli exceed p+1. This proves the lower bound 2p.

For the upper bound multiply by [p][q], which deletes two denominators. The remaining four edges can be assigned to distinct incident vertices by Hall's theorem: an edge subset with k≤4 edges has at least k endpoints, since one, two and three vertices contain at most zero, one and three edges. Each remaining [p_edge] is then paired with a different [m_v] divisible by it; each quotient is a geometric polynomial with nonnegative coefficients. The multiplier has degree p+q−2.

**Exact test.** Label edges 01,02,03,12,13,23 by 3,5,7,11,13,17. The vertex moduli are (105,429,935,1547). Root span 2963 becomes exactly 2969. Integer convolution of the numerator against the four remaining geometric series gives 2969 nonnegative coefficients summing to 3,828,825.

## Three archive checks

- [March Baer incidence census](https://github.com/eliottcassidy2000/math/blob/4c34df5e09d5c58b502726a6d9fa11c0a97e0ef7/05-knowledge/results/baer_partitions_deep_88.out): it distinguishes an incidence count from an actual completion; each disjoint pair completes uniquely in that finite example. Here the Hall endpoint assignment supplies the actual completion of the four unmatched denominator factors. Counting factors alone would not give nonnegative quotients.
- [August positive-genus contracted-valuation note](https://github.com/eliottcassidy2000/math/blob/75c0ab414c9791efc19a11727a7c2c1f1d27178c/01-canon/theorems/THM-3916-positive-genus-collapsed-valuation-keller-obstruction.md): the candidate archive separates local calculation from the compatibility needed to realize a geometric chart. The analogous exact split here is root feasibility versus coefficient positivity; the first p slopes retain the obstruction discarded by the root count. This does not rely on the geometric theorem.
- [November fixed-source Chan–Pak boundary](https://github.com/eliottcassidy2000/math/blob/d219642085975b58cc7ca0656546646598820bab/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/ABSOLUTE_TARGET_BOUNDARY.md): varying responses cannot escape two fixed rooted languages. Likewise increasing coefficients of a short correction arbitrarily cannot evade the initial convexity and reflection constraints. This suggests looking for explicit alternative matched factors, not just new weights.

The arithmetic lesson is a scoped one for the Gilbreath program: preserving several modular marginals does not ensure a positive observation profile at the formal linear-algebra budget. This phase model does not imply anything about when actual prime-gap rows cool.

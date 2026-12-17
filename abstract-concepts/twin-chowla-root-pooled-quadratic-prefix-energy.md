# Replace the maximal Chowla level by prefix energy

The [root-conditioned Chowla transfer](https://github.com/eliottcassidy2000/math/blob/795ad775e74b64bda13b8f2ffb7cdfef1b55d1ed/research/hardy-littlewood-twin-deficit-from-root-conditioned-chowla-level.md) leaves a complementary-divisor sum under Dirichlet GRH. Its moving endpoints do not require a maximum over endpoints, and in one variant the residue classes can also be pooled before squaring. Fix 37/38<θ<1, Q=X^θ, L=log(3X). Write P(n)=n(n+2), and for odd q define
```
C_q(t) = sum_{X<n≤t, n odd, q|P(n)} λ(P(n)).
C_{q,r}(t) = sum_{X<n≤t, n odd, n≡r mod q} λ(P(n)).
```
**Pooled criterion.** Dirichlet GRH plus
```
E = (1/X) integral_X^(2X) sum_{q≤Q, q odd} q |C_q(t)|² dt
    = o(X²/L^9)
```
implies Hardy–Littlewood for twins and its equivalent little-o triangle-deficit bound. No individual root progression needs to pass this criterion.

**Restricted criterion.** Alternatively, use [Euler's short named factors](https://github.com/eliottcassidy2000/abstract-structures/blob/d8b4c9a6205147b32d07a945d1a483298a3fe554/research/twin-chowla-criterion-balanced-named-root-factors.md): sum q|C_{q,r}|² over only roots with gcd(q,r) and gcd(q,r+2) at most X^(1/2+κ), where κ>0 is fixed. The energy o(X²/L^10) suffices in this version. Keep the roots separate here because the split divisor cut is root dependent. Both criteria are open inputs. In either version a square-root-size aggregate estimate E≪XQ L^C with fixed C would more than suffice.

## Proof

Use the paired cutoff and squarefree expansion in the cited transfers, retaining their power slack. The remaining terms in the pooled version are an O(L²) weight times C_q(2X)−C_q(t_l) for each representation q=l e² (e squarefree is optional for bounding the multiplicity), with q≤Q. The crucial fact is that the lower endpoint depends on l and is identical across all roots for the pooled reduction. Let s(q)=#{e:e²|q}. Thus for a fixed q there are at most s(q) such terms. In the restricted version, for a fixed (q,r) the root identifies q_0,q_2, and each e with e²|q gives at most one split e_0,e_2. Hence the multiplicity there is at most s(q) per eligible root as well.

For an arbitrary endpoint t in [X,2X], average the prefix on an interval I⊂[X,2X] of length ηX with endpoint t. If F is pooled, moving to any endpoint u in I changes it by at most ρ(q)(ηX/q+1), where ρ(q)=2^ω(q) counts all roots for odd q. For a single root the same estimate holds without ρ(q). In either case the other term is bounded by (ηX)^(-1/2) times the L² norm of F on [X,2X]. This also handles t=2X without a pointwise input.

The elementary Euler-product bounds are
```
sum_{q≤Q, q odd} s(q)²/q ≪ L,
sum_{q≤Q, q odd} s(q)² ρ(q)/q ≪ L²,
sum_{q≤Q, q odd} s(q) ρ(q)/q ≪ L².
```
Indeed s(p)=1, ρ(p)=2, and the contribution above first prime powers is O(p^(-2)), using s(p^a)=1+floor(a/2). For the last sum without 1/q the bound QL² suffices. Cauchy–Schwarz with q-weight then bounds the remaining determinant sum by
```
pooled:     O(L^(5/2) sqrt(E/η) + η X L^4 + Q L^4),
restricted: O(L^3     sqrt(E/η) + η X L^4 + Q L^4).
```
The squarefree tail in the transfers can stay O(X/L^A) for arbitrary fixed A. Set η=L^(-4)ν with ν→0 more slowly than E L^9/X² (pooled) or E L^10/X² (restricted). Each contribution is then o(X). This proves the conditional claims.

The prior maximal marked levels imply the corresponding new energy inputs. Under the stronger all-root hypothesis, let M_q be its classwise maximum. Then q|C_q|²≪ X ρ(q)² M_q by one trivial bound and one hypothesized bound. The divisor-moment weighting in the earlier note gives all log savings. For the restricted form, the same argument summed over its allowed roots has at most ρ(q) rather than ρ(q)². This establishes the weakening without claiming either new input follows from GRH.

## Three archived operations

- [The marked permutation frame](https://github.com/eliottcassidy2000/abstract-structures/blob/cb1889a57eee83fe9b118b2ab07e504f91dd4138/research/carousel-unframed-power-exact-cyclic-order.md) suggest retaining the endpoint mismatch. Here the interval-occupancy term explicitly pays for moving a marked endpoint.
- [Exact conductor slice](https://github.com/eliottcassidy2000/abstract-structures/blob/84f7c6ea3e78455032db05886ef80a7fff39b896/research/grh-exact-conductor-energy-unweighted-tournament-slices.md) motivates choosing whether to group channels before or after squaring. In the pooled reduction the coefficient is root-independent, which makes that grouping legitimate.
- [Seven-name circular reports](https://github.com/eliottcassidy2000/abstract-structures/blob/7e3d86ba28fabe1ff96effe9926231345b983fe6/research/carousel-seven-names-exact-error-erasure-frontier.md) distinguishes whole rows from the smaller data actually certified. Here a square-divisor index has no extra prime-level multiplicity on squarefree q, which is why replacing it by a full divisor count pays unnecessary logs.

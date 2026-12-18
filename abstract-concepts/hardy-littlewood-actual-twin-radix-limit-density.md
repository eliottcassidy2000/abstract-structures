# Actual twin-radix mass cannot live on a curve

Independent [divisor switching](https://github.com/eliottcassidy2000/math/blob/81234f4c4a6d559a91a60658cb40c5bd7184ea36/research/hardy-littlewood-twin-radix-independent-divisor-switch.md) gives more than a short CRT reindexing. It gives an unconditional two-dimensional regularity theorem for the **actual-prime-weighted** measure. That is different from [Farey-shell integer mixing](https://github.com/eliottcassidy2000/abstract-structures/blob/0b40e8496f2233665ab493bc1807cfe423b6ca62/abstract-concepts/digit-carry-farey-shell-crt-mixing.md), which has no twin indicator.

For n in [X/2,X−3] with n,n+2 prime, put mass (log p)(log q)/X at (log p/log X,log q/log X) for every p|n+1 and q|n+3 with p,q prime, counted only to first power. Let μ_X denote the sum of these atoms. (Allow p=q; the only possibility is 2, so it does not affect a limit.) These measures have bounded total mass, by the twin upper sieve and Σ_(p|n+c) log p≤log(n+c). 

**Every weak limit is absolutely continuous, with density in L^u([0,1]²) for all 1≤u<5/4.** In particular no limiting mass can be supported on a curve of planar measure zero, a set of exceptional power ratios of measure zero, or the square-root seam. The statement does not require that the limiting measure is nonzero, and identifies neither its mass nor its density.

## A rectangle bound away from the joint seam

Write L=log X and ρ(x,y)=max(|x−1/2|,|y−1/2|). If I×J is a rectangle on which ρ≥η>0, then
```
limsup_X μ_X(I×J) ≤ C η^(−4)|I||J|.
```
Split each interval at 1/2 and work with each resulting quadrant separately. In each coordinate leave a prime p≤sqrt X in its original role, and switch p>sqrt X to its complementary integer a=(n+c)/p (c=1 or 3). On n∈[X/2,X−3], the retained integer lies in an interval of log-length at most |I|L+O(1) (or |J|L+O(1) on its side); switched coordinates reverse the log interval up to O(1) in unnormalized log units. In the switched case keep both the original bound log p≤L and the quotient primality test. The two retained moduli a,b have gcd dividing 2 and lcm q₀≤X^(1−η/2) for large X: the product of their sizes is at most X^(1−|x−1/2|−|y−1/2|) up to a bounded factor.

For fixed a,b, the required prime forms are n,n+2 and the switched quotients, so there are 2+s forms for s switched coordinates. Away from primes dividing 6ab their roots are distinct, since their offsets after rescaling are among 0,1,2,3. The same uniform upper sieve as in the [two-switched tail proof](https://github.com/eliottcassidy2000/math/blob/2ce0cfba29bd8250c4d47ce1f0771d36f4d177ea/research/hardy-littlewood-two-mark-upper-product-tail-divisor-switch.md) bounds the count by
```
C X G(a)G(b) / [ab (η L)^(2+s)],
G(t) = ∏_(p|t,p≥5) (1−4/p)^(−1).
```
Here the progression has length at least a fixed multiple of X^(η/2), while actual switched prime values are ≥sqrt X. The usual tiny-prime equality corrections are absent with a small-power sieve level. Extending any additional pin-dependent restriction to the whole dyadic progression is safe for this upper bound.

On an unswitched coordinate, summing log p·G(p)/p over the prime interval costs O(1+|I|L) by prime harmonic summation. On a switched coordinate use log p≤L outside the sum and sum G(a)/a, again O(1+|I|L). For the latter, expand G by squarefree divisors and use the convergent factor Σ g(d)/d; scaling the interval by each d preserves its log-length. Each switch contributes one L from the original prime weight and one extra L in the sieve denominator, so they cancel. After division by X from the definition of μ_X, the bound is C η^(−4)(|I|+1/L)(|J|+1/L). Taking limsup proves the rectangle claim.

## The seam and the integrability exponent

The [actual one-coordinate strip bound](https://github.com/eliottcassidy2000/math/blob/81234f4c4a6d559a91a60658cb40c5bd7184ea36/research/hardy-littlewood-twin-radix-independent-divisor-switch.md) gives μ_X({ρ<η})=O(η+1/L). One can get this case without divisor switching: just sieve twin starts in the progression of the first named prime near sqrt X, sum log p/p over that strip, and bound the other mark by L. Thus every weak limit gives the seam point zero mass and gives its η-neighborhood mass O(η). Off the seam, the rectangle bound gives a density f bounded by Cρ^(−4), by covering with arbitrarily small rectangles or differentiation. On a dyadic annulus ρ~2^(−j),
```
∫ f^(1+ε) ≤ (C 2^(4j))^ε · μ(ρ≲2^(−j)) ≪ 2^((4ε−1)j).
```
The sum converges for ε<1/4. This is genuine regularity of the actual positive prime pool, but it leaves open what happens on sets of positive area, including the main mass in the triangle-deficit comparison.

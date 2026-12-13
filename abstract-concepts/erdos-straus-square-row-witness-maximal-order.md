# Maximal-order multiplicity on a private Erdős–Straus square row

**Atlas starts.** The [directional square-contact gate](prime-square-sum-exits-and-reciprocity-gates.md) distinguishes a frozen modulus q from its variable exit P. The [programmed almost-prime multiplicity](https://github.com/eliottcassidy2000/math/commit/ce0b45f2dfaa445d780ca3e3f88080435e00132c) gives arbitrarily many companions at one square denominator for almost-prime exits, but does not give a sharp scale as a function of P. Here is such a scale **without** requiring exits to be almost prime; the distinction matters.

Fix any odd prime q and any finite bank containing q. Use k coprime to q, x=k², P=4k²−q, b=Px, and P>q. The number of unordered companion pairs with **both** denominators divisible by P has sharp maximal order
```
exp[(log(5)/2 + o(1)) log P / log log P].
```
The same sharp exponent holds for the subclass of **exactly-one-divisible** pairs with factored parameter of the form P²u, u dividing k⁴. A single explicit family of private exits realizes the lower exponent for both subclasses simultaneously. For almost-prime P the exponent also gives an upper bound on *all* companions of the square row; no matching lower exponent for almost-prime or prime P is asserted.

## Factor coordinates and bounds

The marked equation is q/(Px)=1/y+1/z, or (qy−b)(qz−b)=b². Thus let t= qy−b>0; it divides b², and t≡−b mod q is sufficient because t and b are units modulo q, giving the same congruence for the complementary factor. The companions exceed b/q>x for P>q.

Both y,z are divisible by P exactly when both t and b²/t are divisible by P (gcd(P,q)=1). Since gcd(P,k)=1, this says t=P u for some u|k⁴. For the second subclass choose t=P²u, so b²/t=k⁴/u is coprime to P, giving exactly one divisible companion. Each subclass has at most τ(k⁴) factor choices, and the latter choices never identify two different u under swapping the denominators. For the former at most two choices give the same pair.

For an upper bound on τ(k⁴), write the exponent of p in k as e. Then 4e+1≤5^e. Split primes at (log k)^(1−ε). Those below the split contribute o(log k/log log k) to log τ(k⁴) for each fixed ε>0, simply because there are at most (log k)^(1−ε) such primes and each log(4e+1)=O(log log k). Above the split the sum of their exponents is at most log k/[(1−ε)log log k]. Let ε tend to zero after taking the asymptotic upper bound. Finally log k/log log k is asymptotic to (log P)/(2 log log P). For P with at most two prime factors counted with multiplicity, gcd(P,k)=1 also gives τ(b²)≤9τ(k⁴), supplying the all-companion upper bound.

## Simultaneous sharp family via one residue multiplier

Put R=∏_(p≤Y, p prime, p≠q) p and k=(q−1)!·R. Each of the five exponent choices 0,…,4 at each prime of R contributes a distinct divisor of R⁴. These 5^r divisors, with r=π(Y)−1 for Y≥q, are all units modulo q. Pick a most populated residue class ρ, with at least 5^r/(q−1) divisors. For any required unit residue s, multiply this entire selected class by the particular representative c in {1,…,q−1} of sρ⁻¹. Because c divides (q−1)!, all the products are distinct divisors of k⁴ and have exactly residue s. The selected class can be reused, choosing a different c, for either direction of the companion-factor test.

For t=P u the needed u-residue is −k² mod q. For t=P²u it is −k²/P≡−1/4 mod q. Both are units. Thus there are at least 5^r/[2(q−1)] unordered pairs in the first subclass and at least 5^r/(q−1) in the second. The prime number theorem gives log k∼Y and r∼Y/log Y, proving the sharp exponent. As Y grows, the exits eventually have no other bank contact: each particular second port would factor a fixed nonzero difference of squares, allowing only finitely many exits. This proves simultaneous lower bounds for a family of **unrestricted integer** P, not for a prescribed P or even for P with finitely many specified prime factors. It does not resolve [Erdős #242](https://www.erdosproblems.com/242).

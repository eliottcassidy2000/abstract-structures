# Random twin signs with a large prime factor: a named-root concentration bound

Extend the [prime-sided three-port block law](https://github.com/eliottcassidy2000/abstract-structures/blob/02c398ae6c75a7835695ce0373f70fbc77fa7270/research/twin-chowla-random-prime-sided-conditional-blocks.md) from prime endpoints to composite endpoints with a large prime factor. The size of a named residue class limits how many times any live prime sign can be reused. The bound concerns the random completely multiplicative sign model, not actual Liouville signs.

Fix an octave X<n≤2X, an odd modulus q, a residue r modulo q, and a threshold Y>sqrt(2X+2). Put independent fair signs on all primes and condition on the signs at primes ≤Y and at the prime divisors of q. Select any deterministic subset I of the odd starts n≡r mod q for which at least one of n,n+2 has a prime factor p>Y with p not dividing q. Write f for the random completely multiplicative function. With any deterministic real weights w_n, define S=Σ_(n∈I) w_n f(n)f(n+2).

Then the conditional mean of S is zero, and
     
    Pr(|S|≥t | frozen signs) ≤ 2 exp(−t²/(4 D Σ w_n²)),
    D = 2(1+X/(2qY)).

In particular on moduli q≥X/Y this portion of a full named root has a subgaussian tail with absolute scale O(sqrt(Σw_n²)), uniformly in every choice of frozen signs. A union bound gives simultaneous bounds with an extra O(sqrt(log X)) across a polynomial-sized deterministic root bank; the frozen sets may differ between roots. This is ordinary simultaneous probability over the original prime signs, not a claim of simultaneously handling adaptively selected frozen-sign calibrations.

**Proof.** Each endpoint has at most one prime factor >Y and that factor has exponent one. No such prime can divide both endpoints since their gcd is one for odd starts. Thus each live row is a product of either one or two *distinct* live signs times a frozen unit sign, and has zero conditional mean. For a live p, the positions at which it affects the row satisfy n≡0 or −2 mod p, as well as n≡r mod q and n odd. Since p does not divide q and p is odd, each of these conditions intersects the root in one class modulo 2pq. Therefore p affects at most D rows, irrespective of the root or the choice of I.

Changing the sign at p can change S by at most 2 times the sum of |w_n| on its incident rows. The sum of squared ranges in the bounded-differences estimate is at most 4D times the sum of w_n² over all prime-row incidences, hence at most 8D Σw_n² because each row has at most two live primes. For clarity, the exponential estimate follows by revealing the live prime signs in order; each conditional-expectation increment has conditional range of length at most that coordinate's change bound. The bounded-range exponential-moment inequality, followed by optimization of the exponential tilt, gives the stated factor 4D.

**What stays outside.** This is not a concentration claim for starts with no unconditioned prime above Y. Those rows have deterministic conditional outputs and may carry the entire conditional bias. Nor does the inequality imply independence of the individual rows: sharing a prime gives contact at a named column, and four-cycle parity constraints can survive. The theorem is a clean large-prime/concentrated versus frozen/smooth split for the random reader; the deterministic [curved octave Chowla criterion](https://github.com/eliottcassidy2000/math/blob/de86bad4759eebcfd08c6d03a0ac9f5f29a88199/research/gauss-twin-curved-full-octave-mobius-root-reader.md) remains open.

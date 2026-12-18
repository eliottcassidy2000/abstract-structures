# Moving gcd faces in the two-digit Armstrong wheel

- **Carrier and marks:** marked value/base incidence with digits (a,c), owning gcd g=gcd(a,c), v=a/g, radial position, and the radix exponent.
- **Exact comparison:** write c=vt+1 and require vt≡−1 mod g. On a fixed wheel coprime to g, (v,t)↦(g v,t/g) carries the residue polynomial to the primitive chart without changing the marked shifts. A wheel prime dividing g rejects the face when zero is a marked shift.
- **Proved consequence:** the product law in radius and log v is uniform over g≤R^(1−ε). At log g/log R→γ the conditional radix interval is [1/2,1−γ/2]. The full unconditioned census weights many such faces and does not have the conditional uniform radix law. [Proof](https://github.com/eliottcassidy2000/math/blob/0a5034f8e9ce9f1c8f01443f0d9fa987ede90c86/research/weil-armstrong-moving-gcd-face-fixed-wheel-limit.md).
- **Scope:** fixed candidate wheels, not actual primes. Counts attach to base/value incidences rather than distinct composite values. The next test is how far the modulus can grow while uniformity over moving faces remains quantitative.

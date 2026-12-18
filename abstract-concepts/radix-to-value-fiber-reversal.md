# Reverse the fiber: from radix to value

**Carrier.** A digit relation with base b, value n and marked coordinates (a,c). For two-digit Armstrong numbers the incidence equation is ab+c=a²+c².

**Move.** At fixed b, complete the square to obtain a Gaussian circle of norm b²+1. At fixed n, retain the ordered square coordinates of n and recover b by division. At a value ceiling, reversing the order of summation gives complementary roots 0 and 1 at every prime power dividing a. This is the same distinction as [residue-tree precision](../concepts/residue-tree-precision/README.md): forgetting which root lifted loses the mark even if the aggregate count is right.

**Defect and repair.** A sum-of-two-squares certificate alone does not imply an integral radix. The missing gate is a | c(c−1). Primality repairs this by forcing gcd(a,c)=1 and hence c≡1 mod a. That gate also forces c>a, eliminating the other orientation of a prime's Gaussian square pair. For example, 293 chooses the unique ordered pair (2,17); the norm 202 has the square pair (9,11) but fails both orientations.

**Composition.** Write c=at+1. The value ceiling then bounds the product at. Sieve in the longer coordinate of each half of that product region: the same singular-factor budget works in either direction, although the exceptional primes differ. This gives O(√X) prime incidences across *all* radices. The unconstrained incidence count is of order √X log²X instead.

**Scope.** The [proof and exact replay](https://github.com/eliottcassidy2000/math/blob/d2326984fdc560650108b8493db43d8254f682a2/research/narcissistic-value-ordered-two-digit-sieve.md) control the cost of erasing the two-digit chart before testing a prime tuple statistic. They do not control the tuple statistic on the complement. Use a projection argument to price the loss of a marked chart; do not infer global cancellation from a low-cost erasure.

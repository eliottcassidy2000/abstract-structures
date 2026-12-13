# Egyptian fractions ↔ layered Cayley antipodes

For a reduced residual ℓ/N with ℓ an odd prime, label the cycle of length ℓ−1 by discrete logs of units modulo ℓ. Each prime factor occurrence of N contributes a layer with three possible steps: its log, the negative, or zero.

**Exact dictionary:** the product of the signed factors is d/N, where d is a positive divisor of N². A walk reaches the antipode exactly when d≡−N mod ℓ. In that case the two denominators are (N+d)/ℓ and (N+N²/d)/ℓ. A valid pair supplies its divisor d=ℓy−N and hence a walk. Layer order and primitive root are choices; the existence of a witness is independent of them.

**What not to erase:** the multiplicity of each prime factor is a step budget. Replacing the layered walk by the unrestricted Cayley graph can declare an antipode reachable when none of the valid bounded walks reaches it. For safe primes the mod-two and odd-prime fibers separate, giving a sharp guaranteed expansion in the second coordinate. This solves a fixed-denominator test, not the search over first denominators in Erdős–Straus.

[Proof, sharp threshold, and replay](https://github.com/eliottcassidy2000/math/blob/a8736dde10628e0a7abd9dce588d81c7e97971e3/research/erdos_straus_safe_prime_antipodal_cycle_20261213.md)

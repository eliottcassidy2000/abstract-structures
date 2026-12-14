# Mixed cyclotomic clocks can disappear from the nonnegative exact-cover semigroup

[Gauss's coprime-clock semigroup](https://github.com/eliottcassidy2000/math/blob/59b4e85407baed81e6e0a4e50aac6e0ca4f0744c/research/gauss_multicover_coprime_clock_semigroup_20261214.md) splits purely independent clocks; [Hadamard's junction tree](https://github.com/eliottcassidy2000/math/commit/80de71122a8f542c3714a8b8198a71cb166b91b3) handles a different overlap model with full divisor palettes. Here a mixed mode need not be bought at all, despite actually being available in the Fourier support.

Write L=∏_p p^a_p for the period given by the lcm of the allowed nontrivial cyclotomic orders of a fixed motif B. Choose a cut L₀=∏_p p^b_p dividing L. Call a prime coordinate *deep* for an order d if v_p(d)>b_p.

**Integral projection theorem.** If every allowed order not dividing L₀ is deep in at least two distinct prime coordinates, the exact-cover multiplicity semigroup is unchanged by discarding **all** the orders not dividing L₀. In particular this can discard mixed modes that join previously coprime clock groups.

**Proof.** On the CRT period, let x be a nonnegative integer sampling word whose convolution with B is the constant m. Thus all its nonconstant Fourier orders are allowed. Average x over every fine coordinate inside each coarse class mod L₀, giving x₀. This preserves the mean, nonnegativity, and the retained Fourier orders. To see integrality, hold one fine coordinate at any chosen value and average the other fine coordinates. Every discarded character is nontrivial in at least one of those other fibers, so this partial average is still x₀. Its denominator divides N/p^(a_p−b_p), where N=L/L₀. This holds for each p dividing N, and these denominators have gcd one. Hence x₀ is integer in every coarse class. It has exactly the same multiplicity since m=B(1) times the mean. Conversely, a coarse solution lifts periodically without change. This applies to all exact multiplicities, not only sufficiently large ones. If an order is deep in only one coordinate, its partial average can survive, so the integrality argument no longer applies.

## A binary example with a genuine mixed order and a remaining hole

Take
```
F(z) = 1+z^54+z²+z^38+z^74,
B(z) = (1+z)(1+z³+z⁶) F(z⁸).
```
The base block has degree 7, so the five translated blocks do not overlap and B is binary, with B(1)=30. F has precisely the cyclotomic order 108. At order 108 the terms split into an opposite pair and a rotated three-cycle. For the exhaustive exclusion of other orders, any candidate d has φ(d)≤74 and d≤2·74² (use φ(d)²≥d/2, factor by factor). Compute each monic Φ_d recursively from z^d−1 and test exact divisibility. This leaves only 108. Substitution z→z⁸ then gives exactly order 864, since d/gcd(d,8)=108 forces d=864. The full allowed orders of B are therefore 2,9,864. At L₀=18 the discarded order has both a higher 2-part and a higher 3-part. Gauss's coprime result gives the exact semigroup ⟨15,10⟩. The mixed order is real but does not fill the gap at multiplicity 5.

This binary B can also be viewed as an inverse pulse of a binary stencil. Over F₂ every root of B is nonzero and of finite odd order. Take the odd part of T to be the lcm of these orders and the 2-part so large that the multiplicity of every root in 1+z^T exceeds twice its multiplicity in B. Then P=(1+z^T)/B has constant term one, retains every such root, and retains multiplicity greater than half the 2-part of T. Thus z mod P has order exactly T and B is its inverse pulse. This is a finite stencil result, not Gilbreath on primes.

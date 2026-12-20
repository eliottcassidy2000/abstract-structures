# Collapse the third-order Paley table to a single lag coordinate

For an odd prime p, a proper nonempty support A in Z/p is determined, up to translation, by **p diagonal sums** of its third-order count table, rather than the full p×p table. Neither covariance nor the full two-dimensional read is needed. This sharpens the [full third-correlation reconstruction](https://github.com/eliottcassidy2000/math/blob/8355c87b4acf670f8b71bc753bb29024c67cacc7/research/hardy-paley-shift-third-correlation-reconstructs-marked-set.md).

Let f(h) be the integer Paley shift count of A (the same proof works directly with its indicator), and define the compressed read
```
D(z) = Σ_{s+t=z} Σ_h f(h) f(h+s) f(h+t).
```
Translation of f changes none of these. In fact the single exact algebraic number Σ_z D(z) ζ^z at a primitive p-th root ζ suffices; this is not a claim that one finite-precision real sample suffices.

Write F(k)=Σ_h f(h) ζ^(kh). The compressed Fourier read at k is F(k)^2 F(−2k). All F(k) are nonzero for k≠0: the proper indicator has this property since the only rational relation among the p powers of ζ is their total sum, and the Paley convolution multiplies it by another such nonvanishing coefficient from the nonzero nonsquare indicator (the sign and nonzero scale of the shift parameter are immaterial).

Suppose supports A and B give the same algebraic read at k=1. Its Galois conjugates give equality at every k≠0. Put r_k=F_B(k)/F_A(k). Because the original signal is real, the equality gives
```
r_k² · conjugate(r_(2k)) = 1.
```
Under the finite doubling cycle starting at 1, absolute values therefore satisfy |r_(2k)|=|r_k|^(−2). Closing the cycle forces |r_1|=1 (likewise for every k). Now r_(2k)=r_k²; if e is the order of 2 modulo p, this implies r_1^(2^e−1)=1.

The odd-order root of unity r_1 lies in Q(ζ). Its order must divide p: if its order is m, it and ζ generate Q(ζ_lcm(p,m)), whose degree equals p−1. The totient formula then forces lcm(p,m)=p for odd m. Thus r_1=ζ^a for some a, and Galois conjugacy gives r_k=ζ^(ak) for every k≠0, even when 2 is not a primitive root. After canceling the common Paley multiplier, this says the two indicator functions agree up to translation and an additive constant. Two proper nonempty binary indicators cannot differ by a nonzero constant. This recovers the support, including its size.

The compression keeps the arithmetic-progression statistic y+w−2x of the three read positions. It works because every nonzero Fourier frequency is a Galois conjugate, and the single recurrence along doubling forces a translation phase. This is exact local wheel reconstruction, not finite-precision recovery, rational rank, or a prime-start distribution.
## Prime-power boundary: the full compressed read works at p² and fails at p³

The prime case was found independently [by Parmenides](https://github.com/eliottcassidy2000/abstract-structures/blob/ee8eb2dd8d079a8ce54840e14021c826f791c3e6/abstract-concepts/paley-ramp-one-cyclotomic-cubic-read.md). On a cyclic prime-power wheel, consider the compressed read of the **binary support itself**, including its total, which is |A|³. The result is different at consecutive powers:

* **Order p²:** it still determines the subset up to translation.
* **Order p³:** counterexamples exist for every odd prime p, even with the same support size.

On order p^j, Galois conjugacy says that the Fourier coefficients are either all nonzero or all zero at each given conductor. Whether that conductor is active is visible from the compressed read, since k and −2k have the same conductor. The prime-case doubling proof applies separately at each active conductor p^i, producing a translation phase at that conductor, but not yet a common phase.

At order p², first align the active top conductor by a translation. If it is inactive, both subsets are full unions of the fibers modulo p, and the prime theorem applies to the quotient (constant cases are read by size). Otherwise equality of the top coefficients means the two binary rows differ by a constant on each p-point fiber. Consequently each partially filled fiber is unchanged, and the partial-fiber set is the same in both supports. The fiber means are translated on the quotient by the lower conductor's phase, with no additive constant because sizes agree. If the lower conductor is inactive, the means are constant and equal. If its shift is nonzero, it must preserve the nonempty partial-fiber set, hence that set is the full quotient since p is prime. In this case every fiber is unchanged. If the lower shift is zero all means agree directly. This proves the p² result.

At order p³ define P={0,p,2p,…,(p−1)p} and let A be P plus the whole p-point fiber above 1 modulo p², and B be P plus the whole fiber above 1+p. They have the same top Fourier coefficients since the full fibers are invisible there. In the quotient modulo p² the mean rows are translates by p: the P part is invariant under that translate on the quotient, while the full fiber moves as required. Thus every conductor separately has a translation phase and the full compressed reads coincide. But a genuine translation would have to preserve the actual set P, which has a unique longest circular gap, forcing the identity; it cannot move the full fiber. At p=3 this is {0,1,3,6,10,19} versus {0,3,4,6,13,22} modulo 27.

The size hypothesis is not dispensable when discarding the zero-frequency value at p²: modulo 9 the sets {1,2,5} and {0,1,2,3,5,6} have compressed histograms differing by the constant 21. The full histogram does include size. These are cyclic-wheel reconstruction statements, separate from the finite-field Paley kernel at nonprime field sizes.

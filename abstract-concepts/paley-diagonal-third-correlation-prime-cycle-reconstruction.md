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
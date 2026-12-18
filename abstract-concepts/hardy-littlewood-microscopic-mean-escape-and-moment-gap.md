# The missing microscopic interval: exact escape and its moment penalty

Use the [one-hit microscopic optimization](https://github.com/eliottcassidy2000/math/blob/b6b1a4a44cad537a3e7de36d9e09b14b50a48ec1/research/hardy-littlewood-one-hit-sharp-microscopic-scale-fence.md) notation: nonnegative integer counts M on a cyclic tape, common calibration μ, ν=2μ², and score f_j=(j/ν) exp(−j/ν), averaged at j=M_i(M_(i+1)+M_(i+2)). The missing calibrated interval is 2/3<μ<1/sqrt(2 log 3). It has two distinct answers depending on whether a moment bound is retained.

**With only mean calibration, the supremum is exactly 2f₁/3**, filling the interval. This is already the unconditional upper bound. On a tape of length N divisible by three, start with the periodic 011 maximizer. Add the integer nearest (μ−2/3)N to one occupied site. The resulting mean tends to μ and only three reports can change, so the average score tends to 2f₁/3. The calibration excess escapes into one site, whose second moment contribution grows linearly in N. This explains why the calibrated optimum can have a flat segment without there being an optimizing stationary tape of that mean.

**With bounded second moment K, there is a strict gap.** On compact subintervals of the missing interval the gap is at least c (μ−2/3)²/(K+1) for a constant c depending only on the subinterval. This rules out that escape on actual normalized short prime tapes where the sieve bounds the second moment.

Let D=2f₁/3−E f_j, z be the zero density after clipping positive values to one, and u the density of occupied sites with both successors zero. Write D=D_clip+D_loss. The [binary charge identity above](https://github.com/eliottcassidy2000/math/blob/b6b1a4a44cad537a3e7de36d9e09b14b50a48ec1/research/hardy-littlewood-one-hit-sharp-microscopic-scale-fence.md) gives, if z≤1/3,
```
D_clip ≥ (2f₁−3f₂)(1/3−z)+f₂u.
```
For z≥1/3 the support bound gives D_clip≥f₁[(z−1/3)+u]. Thus both |z−1/3| and u are O(D_clip). Let A be the sites with M_i≥2. If such a site has no positive successor it contributes to u. Otherwise its own binary pool has j=1 or 2, and its actual pool is strictly larger. Since ν<1 the score loss on that row is at least min(f₁−f₂,f₂−f₃)>0. Therefore |A|/N=O(D). The mean satisfies
```
E M ≤ 1−z + E[M 1_A] ≤ 2/3 + O(D) + O(sqrt(KD)).
```
Because D is bounded, rearrangement gives the claimed gap; all constants can be uniform on compact subintervals. The linear-sieve mean alone cannot substitute for the sieve moment here. This is an exact example of a rare high block hiding the census excess while preserving almost every marked report, not an estimate of the arithmetic score.

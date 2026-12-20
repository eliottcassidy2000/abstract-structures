# Exact factorial scale of the two overlap root expansions

[Parmenides's phase-difference theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/b1315ba52437a6b16cf017eb8d14ca33c9637e2d/abstract-concepts/erdos935-overlap-root-series-divergence.md) proves divergence of both formal root phases. Their exact factorial scale is determined by the same argument after controlling analytic substitution quantitatively. Write T(z)=Σ t_j z^j for either formal root, with z=1/(h+1). Then

    limsup_(j→∞) (|t_j|/j!)^(1/j) = 1/(2π).

This gives the exponential type of the factorial growth and exact Gevrey order one. It does not assert which individual coefficient subsequences attain it or an optimal finite-block sign estimate.

## A substitution lemma that keeps the exact type

For a scalar formal series f put τ(f)=limsup (|f_j|/j!)^(1/j). If H is analytic near (0,f(0)) and τ(f)<∞, then τ(H(z,f(z)))≤τ(f). To see the exact constant rather than just an unspecified Gevrey bound, fix A>τ(f) and introduce the norm with weights

    w₀=1,  w_j=∏_(i=1)^j (B+A i),     ||g||=Σ_j |g_j|/w_j.

Because the factors in w_j are increasing, w_(j+k)≥w_j w_k. The weighted sequence norm is therefore a Banach algebra for formal multiplication. As B tends to infinity, both z and f−f(0) have norm tending to zero: for the latter, dominate by the summable norm at B=0. Consequently the Taylor series of H can be composed in this norm for sufficiently large B. For fixed B, w_j/(A^j j!) grows only polynomially, so finite norm implies τ≤A. Let A decrease to τ(f). This also shows that an analytic change with analytic local inverse preserves τ in both directions. Dividing off a fixed power of z changes only polynomial factors or fixed index shifts, not τ.

## Apply the analytic phase change

Choose either simple limiting root u and divide the exact phase difference A(t,z)=F(h+t)−F(h+u) by z². The resulting H(z,t) is jointly analytic, by the explicit derivative in the cited phase-difference theorem, with nonzero t-derivative at (0,u) because the limiting root is simple. Thus there is an analytic local inverse in t. The formal root T is this inverse evaluated at −F(h+u)/z², and conversely H(z,T(z))=−F(h+u)/z². The [fixed-phase Borel kernel](https://github.com/eliottcassidy2000/abstract-structures/blob/41275a128b1b5b003be12ff1b8724cae5af4c822/abstract-concepts/erdos935-overlap-exact-borel-kernel.md) has nearest genuine poles at ±2πi, so the Cauchy–Hadamard type of its factorially normalized series is 1/(2π). Applying the lemma in both directions gives the asserted equality.

This conclusion concerns the deterministic phase profile; it leaves the arithmetic prime-sum remainder and Erdős #935 separate.

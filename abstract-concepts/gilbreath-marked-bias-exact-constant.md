# The marked-rail bias constant is exactly 1/(4 log 2−2)

Use [the marked-rail recurrence and convergence theorem](https://github.com/eliottcassidy2000/math/commit/7a2f75f19ee67c0cfbc8777d98c97d41a00ab2db). They establish p_1=1, (2m−1)p_m=Σ_(j=1)^(m−1) p_max(j,m−j) and existence of C=lim m²p_m in the fresh-uniform model. The approximate constant 1.29435 is the exact value **C=1/(4 log 2−2)**. Thus the marked bias p_m/2 is asymptotic to 1/[(8 log 2−4)m²].

**Finite balance law.** Sum the recurrence over m=2,…,N. On the right, an index j appears twice for each m=j+1,…,2j−1 and once at m=2j (with the upper cutoff N). If 2j≤N its coefficient is 2j−1, precisely its coefficient on the left. For 2j>N the right coefficient is 2(N−j), including zero for j=N. Restoring the missing left term p_1=1 and canceling gives the exact identity
```
1 = Σ_(N/2<j≤N) (4j−2N−1) p_j .
```
It also holds for N=1. This is a boundary balance, not another renewal approximation.

Replace j²p_j in this last half-bank by its limiting value C, uniformly as N→∞. The remaining weights are a Riemann sum on [1/2,1], tending to the integral of (4x−2)/x², namely 4 log 2−2. Hence the constant has the stated value. In the source's renewal normalization, the integrated residual is therefore exactly 1/2. This evaluates the constant in the independent uniform driver model; it does not identify a bias for prime gaps.

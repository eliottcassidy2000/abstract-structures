# The overlap roots have distinct even and odd factorial amplitudes

This sharpens the [exact Borel radius](https://github.com/eliottcassidy2000/math/blob/33a3fc9dbbeb56f1397cc8a64a4ce210a1b67e9a/research/hadamard-erdos935-overlap-root-exact-borel-radius.md) to leading coefficients on both parities. It is a formal asymptotic statement about the overlap profile, not a solution of Erdős #935.

Let (z=1/(h+1)), (R=2π), and (Q(t,z)=F(h+t)/z^2) interpreted as a formal expansion. For the left-hand root (T(z)=u+Σ_{n≥1}t_nz^n), put
```
u=(9−sqrt(39))/12,  D=3/4−u,
t_1=13/36−1/(8D),
B=u/2+1/6−t_1,
W_n=(n+1)! R^(−n).
```
Then the two leading laws are
```
n even:  t_n = −4 (−1)^(n/2) W_n/(D R²) + O(W_n/n)
n odd:   t_n =  4 B (−1)^((n−1)/2) W_(n−1)/(D² R²) + O(W_n/n²).
```
Here (B>0): using (0.22<u<0.24) and (0.51<D<0.53), one has (B=u/2-7/36+1/(8D)>0). The [reflection identity](https://github.com/eliottcassidy2000/math/blob/ceb15c3e0784336bdfd6b803f73fb324cfd24222/research/hadamard-erdos935-overlap-zero-reflection-all-orders.md) gives the right root: negate the even terms, retain the odd terms. So the midpoint's factorial growth is down by a factor of order (n) versus the natural even scale of the width, not absent. In particular *both* the midpoint and width retain Borel radius (2π).

## Fixed phase and inversion

Write (Y=Q(u,z)), whose constant term is zero. The [common-pole kernel](https://github.com/eliottcassidy2000/abstract-structures/blob/41275a128b1b5b003be12ff1b8724cae5af4c822/abstract-concepts/erdos935-overlap-exact-borel-kernel.md) has residue 2 at both (iR) and (-iR). Subtract (2/(s-iR)+2/(s+iR)); the remainder is analytic in a disk of any radius less than (2R). The coefficient (Y_n) is ((n+1)!) times the kernel coefficient of (s^{n+1}), so for any (1/2<θ<1) there is
```
Y_n = 4 (−1)^(n/2) W_n/R² + O(θ^n W_n)  (n even)
Y_n = O(θ^n W_n)                        (n odd).
```
The exact log–rational phase derivative in the [phase-difference note](https://github.com/eliottcassidy2000/abstract-structures/blob/b1315ba52437a6b16cf017eb8d14ca33c9637e2d/abstract-concepts/erdos935-overlap-root-series-divergence.md) makes (A(t,z)=Q(t,z)-Q(u,z)) analytic near ((u,0)). Its phase derivative is (3/4-t+z(t^2-t+11/24)+O(z^2)). The analytic inverse (T=H(z,Y)) solves (A(H(z,Y),z)+Y=0), hence (H_y=-1/A_t). At ((z,y)=(0,0)), (H_y=-1/D), and (H_{zy}+Y_1 H_{yy}=B/D^2) by differentiating that reciprocal on (T), since (T'(0)=t_1) and (u^2=3u/2-7/24). For the value of (t_1) directly, the left Bernoulli formula gives (Q(u,z)=2P_2(u)z+O(z^2)) with (P_2(t)=(-t^3+9t^2/4-7t/8)/3). Use (t_1=-2P_2(u)/D).

## Why nonlinear substitution has this error bound

For any analytic (H(z,y)) and any formal (Y=sum_{i≥1}Y_i z^i) bounded coefficientwise by (C W_i), the following holds with derivatives evaluated at the origin:
```
[z^n]H(z,Y) = H_y Y_n + (H_zy+Y_1 H_yy)Y_(n−1) + O(W_n/n²).
```
Indeed, the two end positions of (Y^2) give (2Y_1Y_{n-1}); its remaining convolution has size (O(W_n/n^2)). For that estimate, the (i=2,n-2) terms are (O(W_n/n^2)), and the at most (n) interior terms (3≤ i≤ n-3) are individually (O(W_n/n^3)) by log-convexity of factorials. The pure (z) terms of degree at most two contribute nothing at large (n). For total degree (k≥3), each (z) and (Y) factor is bounded by a fixed multiple of the same zero-constant majorant. Writing the (k) positive indices as (i_j=1+v_j), use
```
sum_(v=0)^m (v+2)! (m−v+2)! ≤ 10 (m+2)!.
```
The endpoints contribute at most (4(m+2)!); the internal terms are bounded by (6(m+1)!) each. Iterating yields a (k)-factor coefficient bound (C_0^k R^{-n}(n-k+2)!). Cauchy bounds for the analytic coefficients, including the (k+1) choices of monomial, only increase the constant (C_0). Dividing by (W_n), the first two factorial losses supply (1/(n(n+1))) and the remaining product is at least ((k-3)!). The resulting sum over all (k≥3) is therefore (O(W_n/n^2)). In particular the odd leading amplitude comes from exactly one degree of transfer, not from an additional pair of Borel poles.

## Archive comparisons (not implications between conjectures)

- [Darboux crossed weights](https://github.com/eliottcassidy2000/math/blob/975dba5bc6c9c04ee43337ca45ce4411808959d7/01-canon/theorems/THM-3691-y0-collision-ring-two-weight-darboux-no-go.md): in the two-weight Poisson bracket the crossed cells can share a weight and cancel. Here the end cells in the first convolution can be isolated explicitly, and their surviving sum is (2Y_1Y_{n-1}).
- [Guarded Collatz friezes](https://github.com/eliottcassidy2000/math/blob/1345db0bd1ecbd63463dfeaf537cf47a4050a04d/05-knowledge/results/frieze_collatz_reset2_20261007.md): an ear preserves a transfer matrix while changing legal source guards. In this problem the common pole pair likewise does not determine the odd root amplitude until the phase derivative is restored.
- [MRB null perturbations](https://github.com/eliottcassidy2000/math/blob/975dba5bc6c9c04ee43337ca45ce4411808959d7/05-knowledge/results/session144_jacobian_eth_mrb_20261103/SYNTHESIS.md): the entire perturbation can preserve the algebraic asymptotic expansion yet change the limiting value in the enlarged model. Here the elementary phase derivative rules out arbitrary modifications of the *phase-dependent formal coefficients*; it does not by itself determine exponentially small changes to the actual root.

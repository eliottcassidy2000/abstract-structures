# Exact rare frequencies of prescribed square-count probe patterns

[The single pulse](https://github.com/eliottcassidy2000/math/blob/d6791b0b0da0832edd055701737325237a87d4d3/research/shannon-erdos935-maximal-square-log-time-path-law.md) and [the higher maximum layers](https://github.com/eliottcassidy2000/math/blob/0d741fa753079e3bc7d26aca61ec6fe4a6b09a48/research/littlewood-erdos935-square-loss-rare-event-hierarchy.md) show why first hit and overlap must be kept. [Optimal width probes](https://github.com/eliottcassidy2000/math/blob/73429bba9a288acfa090f317801178ea97850cdd/research/cauchy-erdos935-rare-square-optimal-width-probes.md) ask how often a cluster is observed. A distinct question is whether probe hits can disappear and then reappear, which forces extra marks. The interval-incidence matrix gives every such finite pattern, with a direct CRT transfer rather than independent reads.

Fix 1≤x₁<⋯<x_m, put k_i=floor(Kx_i), and choose an actual integer start uniformly in [X,2X). At probe i count distinct primes p>k_i whose square divides at least one of the first k_i consecutive integers from that start. For each prescribed nonnegative count vector c, put c₀=0 and

    d = Σ_i max(0,c_i−c_(i−1)).
    λ_ij = (x_i−x_(i−1))(1/x_j−1/x_(j+1)),   1≤i≤j≤m,

with x₀=0 and x_(m+1)=∞. The probability of that exact vector is asymptotic to C(c)/(log K)^d for K→∞, K≤X^(1/(2d+2)−δ), fixed δ>0, where

    C(c) = Σ_n ∏_(i≤j) λ_ij^(n_ij)/n_ij!,
    sum over Σ n_ij=d and Σ_(i≤h≤j) n_ij=c_h for each h.

Equivalently it is the coefficient of t^d ∏ z_i^c_i in exp(t Σ λ_ij z_i⋯z_j). For d=0 this says the zero vector has probability tending to 1. More general finite threshold patterns use the *least* d among feasible count vectors and sum those coefficients; there are finitely many vectors on that layer.

## Why the matrix works

A named mark (p,a) has p² | n+a. Its occupied probes form a consecutive interval [i,j]: the mark has appeared when k>a and vanishes when k≥p. It has exactly that interval iff k_(i−1)≤a<k_i and k_j<p≤k_(j+1), with k₀=0 and no upper prime cutoff when j=m. In the intensity limit the normalized offset is uniform du and the scaled prime measure is dv/v², giving λ above. Consequently a rise by c_i−c_(i−1)>0 costs at least that many births; ending exactly the excess at each fall and otherwise preserving current marks attains d. No “hole” in one mark's probe vector is possible.

To transfer to real starts, cut p at AK where A=(log K)^(d+2). By the multiple count up to 4X and Chebyshev, the mean number of omitted marks hitting any probe is O(K Σ_(p>AK) p^−2)=O(1/(A log K)). There is at most one offset per eligible prime because p>K−1 and offsets are O(K). For d+1 distinct primes, exact CRT gives the product of p^−2 plus O(1/X). The weighted sum of individual mark intensities is O(1/log K), and the total number of available named marks is O(AK²); hence the (d+1)-tuple bound is O(log^(−d−1)K+(AK²)^(d+1)/X)=o(log^(−d)K). It controls r-tuple overcount on starts with >d marks via binom(N,d)≤(d+1)binom(N,d+1). For the d-tuple main term, the analogous CRT errors tend to zero after scaling. Prime asymptotics give each interval intensity, and repeats of a prime in the product measure have negligible mass: a single prime contributes O(K^−1) and the total mark measure is O(1/log K). The product expansion thus gives the multinomial factorials in C(c).

## The two-burst test

For three log-widths a<b<c, require at least r marks at both endpoints and fewer than r at the middle. At the least order d=r+1 there must be r−1 full-span marks, one left-only and one right-only. Hence the probability times (log K)^(r+1) tends to

    exp(−(r−1)(c−a)) (1−exp(−(b−a))) (1−exp(−(c−b))) / (r−1)!.

For example at widths K, 2K, 4K with r=2, the coefficient is 1/16. A cluster that persists across all three instead lives at order r, so replacing the intermediate probe by an independent sample gives the wrong power. The marked interval calculation addresses occurrence of large square factors, not a guarantee of a singleton prime for every start.

# Profinite anchor collisions have an exact Hölder ladder

This refines [the profinite absolute-continuity threshold](erdos25-profinite-ferrers-collision-threshold.md) and contrasts with [the nearly linear rational-anchor transfer](erdos25-overlapping-anchor-sharp-likelihood.md). Consider two profinite anchors and the observations v_p(x−alpha_p), v_p(x−beta_p) at every prime. As before, P is the joint law from one Haar integer, and Q the law from independent Haar integers. Write S for the primes with common first digit and h_p=v_p(alpha_p−beta_p) (possibly infinity). This is a tape result, not a counterexample to Erdős #25.

Assume Σ_(p in S)1/p<∞, so P has a likelihood R relative to Q. For every fixed 1<r<2 the exact criterion is
```
R in L^r(Q)   iff   Σ_(p in S) p^(-(2−r)) < infinity.
```
At r≥2 there is no finite moment if S is infinite or if an anchor pair agrees to infinite depth at even one prime. If S is finite and every h_p finite, all finite moments exist and the earlier rational-type large-moment estimate applies with constants depending on the finite exceptions.

## Exact local recursion

Write t=1/p and w_j=(1−t)t^j. If h≥1, both valuations equal j for every shallow atom j<h, with joint mass w_j instead of product mass w_j². All remaining compatible observations have both valuations at least h; condition on this common cylinder and remove h digits. This gives exactly the h=0 model with joint scaling t^h and independent scaling t^(2h). If U_r(p) is the rth moment in the h=0 model, the full local moment is
```
M_r(p,h) = Σ_(j=0)^(h−1) w_j^(2−r) + t^((2−r)h) U_r(p).
```
Here U_r(p)=1+O_r(t²). For h=∞ omit the last term and retain the geometric series (divergent at r≥2). For 1<r<2, put s=2−r∈(0,1). Uniformly in h≥1, M_r−1 is of order t^s for all sufficiently large p: the j=0 term is 1−O_r(t), at least one of the next atom or final block supplies a constant times t^s, and the geometric series bounds the rest by O_r(t^s). The completely distinct first-digit primes cost O_r(t²). This proves the criterion by multiplying moments. Necessity follows as well by conditional Jensen applied to finite-prime likelihoods of R; sufficiency by bounded L^r martingale convergence. At r=2 every finite positive h contributes h+1+1/(p−1)², so infinitely many such primes force divergence; any infinite h already fails locally.

## Optimal power of error transfer

When S is infinite set
```
theta = inf{s>0 : Σ_(p in S) p^(−s) < infinity},  in [0,1].
```
The supremum of exponents η≥0 for which one constant C gives P(A)≤C Q(A)^η for every measurable tape event A is
```
(1−theta)/(2−theta).
```
Every smaller positive exponent follows from a finite moment and Hölder (when the supremum is zero this makes no positive claim). Conversely a bound with 0<η<1 yields, on A={R>y}, that Q(A)≤(C/y)^(1/(1−η)). Thus all moments strictly below 1/(1−η) are finite. The criterion above, and the failure of r≥2 when S is infinite, exclude every larger η. Exact endpoint validity is not claimed. In particular a collision set with summable reciprocals but theta=1 admits absolute continuity and no positive uniform power at all.

The same exponent 1/2 is the supremum for finite S with at least one infinite h (the single shared valuation then dictates it). Finite S with all h finite falls instead under the almost-linear logarithmic distortion estimate. For Ferrers outer brackets these are powers of the Haar **approximation error**, not finite-X arithmetic discrepancy bounds. A zero exponent here is a limitation of summaries across the two tapes and does not force a density defect.

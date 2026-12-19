# Biased parallel Gilbreath: every fixed phase before a power of two

In the [parallel cap-two ring](https://github.com/eliottcassidy2000/math/blob/97a5b5a978a350cdd6e9a4920efc6b700040b3a3/research/littlewood-gilbreath-parallel-ring-hot-cluster-clock.md), independently seed 1 with probability p, and conditional on being even seed 2 with probability θ (otherwise 0), with 0<p,θ<1. Write q=1−p, v=2θ(1−θ), and a=1−v. [Riemann's two-phase calculation](https://github.com/eliottcassidy2000/math/blob/1a8c35c74b43a572b9e0fcb2eba31294d7bcf062/research/riemann-gilbreath-parallel-ring-biased-phase-dependent-extinction.md) treats t=2^h and 2^h−1. In fact, for any fixed integer r≥0, at t=2^h−r with n q^t→s>0, the probability of a binary ring tends to exp(−s p q(1−C_r)), where
```
C_r = (p/2) Σ_(j=0)^(r−1) (q/2)^j + (q/2)^r · p a/(1−q a).
```
The sum is empty for r=0. For p=1/3 and θ=1/4, the successive hot-run intensities at r=0,1,2 are 27s/189, 30s/189, 31s/189. In the iterated limit r→∞ after h→∞ the intensity tends to s p q(1−p/(2−q)). This is the fair-mark intensity even though θ remains biased. No assertion is made about arbitrary growing r or the distribution of prime gaps.

## Finite marked run and why a whole fair register appears

Condition on an initial even run of length t+J, and write its independent θ-hot bits as x. Let L=2^h. The J output bits H at time t are successive translates of the stencil (1+X)^(L−r); this uses the [marked cap-two parity fibers](https://github.com/eliottcassidy2000/abstract-structures/blob/4cf9a35a5a02e3663a03e9e1c551ea0515c3778a/abstract-concepts/gilbreath-cyclic-cap-two-marked-parity-fibers.md). If J>r then r adjacent XORs of H give the J−r disjoint endpoint XORs of (1+X)^L=1+X^L, hence iid Bernoulli-v. For r=0 this describes all H, so its zero probability is a^J.

For r>0 condition on all the at most 2(J−r)_+ bits used in these endpoint XORs. The first min(r,J) entries of H converge jointly to the uniform word, independently of those endpoint bits. Indeed a nontrivial test of these entries uses a nonzero f with degree <r, and its stencil is (1+X)^(L−r) f. Choose a fixed power of two b≥r. Below X^L the coefficients of that stencil are the repeated b-bit block f(1+X)^(b−r), since
```
(1+X)^(L−r) f = (1+X^L) f/(1+X)^r,
f/(1+X)^r = f(1+X)^(b−r)/(1+X^b).
```
The block is nonzero and has degree <b. Conditioning fixes only O(J) inputs, so every nontrivial test still has Hamming weight ≥L/b−O(J). Its bias is at most |1−2θ| to that power. Fourier inversion on the bounded register gives convergence to uniform. When J>r the first r bits and r-th adjacent differences determine the whole H by forward recursion. Thus the limiting probability of a cold run is 2^(−J) for J≤r and 2^(−r) a^(J−r) for J>r.

The conditional excess length J is geometric with mass p q^(J−1), and candidate onsets have intensity s p q. Average the two cold formulas and use the independent guarded-block Poisson argument in Littlewood's note. Fixed-J convergence suffices because the geometric tail dominates. If θ≠1/2 then a>1/2, so C_r strictly decreases to p/(2−q): each additional pre-dyadic offset gives a distinct intensity. The phase survives even when both the escape scale n q^t and the entrance bias are held fixed.

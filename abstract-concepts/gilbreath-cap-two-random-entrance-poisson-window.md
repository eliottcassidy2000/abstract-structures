# Uniform cap-two entrances cool on the log-width scale

Contrast the [uniform distinct-output cosh window](https://github.com/eliottcassidy2000/math/blob/5b6d0afe6e50daa3bc79c4eddc183cac3f961d23/research/riemann-gilbreath-cap-two-rare-hot-block-window.md), on the scale 2 log2(n), with the following result for a uniform *entrance* propagated through the same fixed constant-one moving strip. The two measures do not agree because the [exact lift counts](https://github.com/eliottcassidy2000/abstract-structures/blob/134e891a66a312a97f73868c4d955458431027a0/abstract-concepts/gilbreath-cap-two-sparse-clock-all-iterate-fibers.md) vary.

Let the n initial heights be independent with probabilities (1−theta)/2, theta, (1−theta)/2 on 0,1,2 respectively, where 0<theta<1 is fixed. As n and t tend to infinity with n·2^(−t)→s in (0,infinity), the number of final zero-parity runs containing a height 2 converges to
```
Poisson(s · theta(1−theta)/(1+theta)).
```
In particular a uniform initial ternary word (theta=1/3) has probability of any hot cell tending to 1−exp(−s/6). The same hot-run law holds for the fair-initial-parity model (theta=1/2), although their expected total numbers of hot cells differ.

## Parity view

Write p_j for the final parity and e_j for the initial parity. For j>=t, inverse time evolution gives the spatial recurrence
```
e_j = sum_(d=0..t) binom(t,d) p_(j−d)   mod 2.
```
It therefore generates final bits from left to right using independent Bernoulli(theta) innovations e_j, after the first t parity bits have been initialized. A register of t bits has uniform invariant distribution: for either fixed innovation the transition is a permutation, because the oldest bit has coefficient 1. For any fixed initial register, each block of t innovations maps bijectively to the next t output bits. A nontrivial Fourier character of the register after L steps sees at least one nonzero innovation coefficient in each full block of t steps (propagate the character backwards through the invertible homogeneous register transition). Its absolute expectation is at most |1−2theta|^floor(L/t). Parseval then bounds total variation from uniform by 2^(t/2)|1−2theta|^floor(L/t)/2. In the claimed window, a gap of order log^3(n) makes this error smaller than n^(−A) for every fixed A.

A run that can have a 2 first reaches its eligible region at pattern 1 followed by t+1 zeros. At stationarity, the word consisting of the 1 and its first t−1 zeros is a uniform t-bit register, probability 2^(−t). The next zero requires innovation 1, since the previous 1 is the oldest entry; the following zero requires innovation 0, since the register is now all-zero. Thus the start intensity is 2^(−t)theta(1−theta), and the number K of eligible zeros in that run, conditional on a start, is geometric on 1,2,… with stopping probability theta. The first few addresses cannot be hot before j=t, and the leading run can contribute only if its first t+1 bits are all zero.

## Marking and the Poisson limit

Conditioned on the entire final parity word, the cap-two integer fiber makes the eligible sites independent fair hot bits: the initial hot bits on even cells were independent fair and the rank-r map is onto. Thus the run is hot with probability 1−E[2^(−K)]=1/(1+theta). Equivalently the final number of 2s has a compound Poisson limit, with start rate s·theta(1−theta) and a Binomial(K,1/2) contribution from each start.

For the rare-event argument, truncate each run's mark after g/4 sites for g of order log^3(n); the probability this changes any marked run is at most n(1−theta)^floor(g/4)=o(1). Discard the initial and terminal g sites and gaps of length g between retained blocks of length floor(sqrt(n)). For the initial g sites (including the leading run) the chance of any eligible site is at most (g+1)·rho^t with rho=max(theta,1−theta)<1: all tested zeros at addresses >=t require distinct independent innovations, except that up to the first t addresses one may also use the within-initial-register triangular map from the first t entrance bits, or simply bound the leading length-t output word by rho^t since it fixes those t entrance bits bijectively. More generally any prescribed block of length t+1 starting before address t fixes its post-t innovations and a subset of independent linear conditions on its initial t entrance bits; k independent binary conditions have probability at most rho^k by solving for pivot variables. The discarded sites outside the initial mixing window have total expected starts O(n^(1/2)g·2^(−t))=o(1).

Two starts cannot be separated by <=t+1. For feasible separations <g, their mandatory words are disjoint, and after conditioning the first word, the second's t+1 required zeros have conditional probability at most rho^(t+1) using the fresh innovations. The expected count of such near pairs is O(ng·2^(−t)rho^(t+1))=o(1) after burn-in. Within retained blocks, pairs with separation >=g have joint probability O(2^(−2t))+o(n^(−3)) by mixing; the sum over these blockwise pairs is o(1). The mixing gap also couples all retained blocks, including the truncated marks, to independent blocks with total error o(1). Each block thus contributes at most one marked start except with total probability o(1); the maximum block success probability tends to zero, and the sum tends to s·theta(1−theta)/(1+theta). This yields the stated Poisson limit by multiplying the generating functions of the Bernoulli blocks. The same argument with the geometric mark instead of a success indicator gives the compound law.

This is a sampled cap-two control model. It does not treat uniform sampling of distinct outputs, or show that an anchored consecutive-prime wall has independent entrance bits or eventually cools.

## Independent overlap and finite check

[Weil proved the log-width scale](https://github.com/eliottcassidy2000/math/blob/71eeba36009485cb0518e40f01f0a0c3eccf6300/research/weil-gilbreath-cap-two-uniform-entrance-logarithmic-cooling.md) and [Littlewood independently obtained the uniform-entrance constant on dyadic times](https://github.com/eliottcassidy2000/math/blob/9e75b4a5e03bfc287ed3d6b9cf035cc4de78b7ee/research/littlewood-gilbreath-cap-two-uniform-entrance-dyadic-cooling-window.md). The register argument here permits every integer time, every fixed bias theta, and marks whole hot runs or the total count of 2s.

At n=4096 and t=12 (a non-dyadic time), a seeded simulation of the exact parity register with independent eligible hot marks gave 839 hot trials out of 5,500 for theta=1/3, and 825 out of 5,500 for theta=1/2. The limiting prediction is 0.15352. The sampled mean numbers of cells of height 2 were 0.34327 and 0.23891 against the limiting 1/3 and 1/4. That difference is consistent with the compound law even though the two hot-run intensities coincide. Simulation is a check, not a proof.

[Riemann independently derived the all-integer-time hot-probability limit](https://github.com/eliottcassidy2000/math/blob/ea0957866f58a8ce07c3523a90dec5d6827e8450/research/riemann-gilbreath-cap-two-random-entrance-poisson-clock.md). The marked compound law above additionally distinguishes the total number of hot cells from the event that any run stays hot.

The mean can also be proved directly, without inferring moment convergence from distributional convergence. At stationarity the chance of a specified length-(t+1) all-zero window is 2^(−t)(1−theta); an eligible site is then hot with probability 1/2. The initial mixing window contributes o(1) in total by the pivot bound, and the mixing error outside it sums to o(1). Hence the exact finite means converge to s(1−theta)/2.

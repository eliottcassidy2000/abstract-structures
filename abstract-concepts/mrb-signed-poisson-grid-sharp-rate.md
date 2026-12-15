# Signed Poisson averaging before bounding the MRB error

The normalized shifted factorial family π^(n/2)/(n−2)! is a Poisson law with mean √π and shift two. Its maximum is three. The actual unit-ball volume has a different [paired Gamma normalization](odd-ball-volume-and-reversing-involution-centralizer.md).

[Proof](https://github.com/eliottcassidy2000/math/blob/80e8c5c552e1ee65afd5b27468dbe305c4f82692/research/level-five-converse-gaussian-mrb-quotients.md): the MRB increment n^(1/n)−1 is the Laplace transform at n of the convolution exponential of −log(t)−γ, minus its unit atom. The alternating tail supplies 1/(1+e^(−t)). Keeping the sign until the Poisson average puts exp(−λ) outside the integral, instead of the slow bound from absolute remainders. The exponential rate −1 is sharp in limsup because the pushed-forward measure reaches zero. This improves a known smoothing estimate; it does not give a finite closed form at λ=√π or settle arithmetic properties of MRB.

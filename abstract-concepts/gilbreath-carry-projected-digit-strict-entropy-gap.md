# Carry-fractal digits have strict negative correlation at every lag
The [common barycentric projection](https://github.com/eliottcassidy2000/math/blob/fdc53a7923a378b7fea2ea989f865f6b73fd1fc2/research/euler-gilbreath-carry-barycentric-projection.md) has ones frequency p=(1+a)/3 at carry fraction a. Its dimension is in fact strictly smaller than the binary-entropy bound H₂(p) at every interior subcritical tilt 0<z<1.

Use the stationary version of the hidden chain (conditioning the initial carry affects neither almost sure digit frequencies nor the following entropy bound). Write T=[[3,z],[1,3z]], B=[[1,z],[0,2z]], top and second eigenvalues λ,μ, and l,r for corresponding top left/right Perron vectors. Then w=lBr/(lr)=λp. With the Perron projector P=rl/(lr), T^(h−1)=λ^(h−1)P+μ^(h−1)(I−P). The stationary covariance between one-digit indicators at separation h≥1 is
```
(μ/λ)^(h−1) · [l B² r/(lr)−w²]/λ²
 = −(μ/λ)^(h−1) · (w−1)(w−2z)/λ².
```
The second expression uses the polynomial identity (B−I)(B−2zI)=0. Reversing the chain leaves these two-point probabilities unchanged.

Both factors are strictly positive. The left Perron equation gives l(B−I)r=(λ−z−1)l₁r₁>0. The right Perron equation gives l(B−2zI)r=(λ−2−2z)l₀r₀>0, since the discriminant 9(1−z)²+4z exceeds (1+z)² by 8(1−z)². Also μ>0 since det T=8z. Thus all distinct lag covariances are strictly negative.

Consequently the entropy rate is at most H(D₂|D₁)<H₂(p), unlike the Bernoulli law with the same one-frequency. Explicitly, if γ is the lag-one covariance, the upper bound is
```
p H₂(p+γ/p) + (1−p) H₂(p−γ/(1−p)).
```
This is also a Hausdorff dimension upper bound: almost all binary sequences have the stationary pair frequencies, and the usual binary Markov type count bounds the size of the set of their length-k prefixes by 2^(k(H(D₂|D₁)+o(1))). In the nonstationary spatial measure the same frequencies follow from the finite-state ergodic theorem by conditioning the starting state. This refines the [projected symmetry and entropy bound](https://github.com/eliottcassidy2000/math/blob/8117944d1d243fda31c2519dd859e39039aca799/research/cauchy-gilbreath-carry-spatial-renyi-and-threefold-projections.md) and concerns eligible source slots, not actual prime-gap values.

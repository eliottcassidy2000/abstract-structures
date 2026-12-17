# One unweighted tournament per rational character orbit, with sharp clearing scale

The [conductor energy boards](https://github.com/eliottcassidy2000/abstract-structures/blob/84f7c6ea3e78455032db05886ef80a7fff39b896/research/grh-exact-conductor-energy-unweighted-tournament-slices.md) distinguish exact conductors. A single conductor can contain several character orbits. The rational seam can isolate each full Galois orbit without algebraic edge weights.

Let G=(Z/QZ)^×, g=|G|, and let χ be a marked character of order m and kernel K. Choose a generator of the cyclic quotient G/K and write j(a) for the exponent of aK in that quotient. The characters with exactly kernel K are precisely the Galois conjugates of χ: the faithful characters of a cyclic group of order m are indexed by exponents prime to m. By Fourier orthogonality the projection P_K onto this orbit has entries
```
P_K(a,b) = c_m(j(a)−j(b))/g,
c_m(t) = Σ_{u mod m, gcd(u,m)=1} exp(2πiut/m).
```
These are integers in the numerator; the kernel is independent of the generator. The gcd of all c_m(t) is h=m/rad(m), with h=1 for m=1. For a prime power ℓ^k the complete residue sum minus the sum on multiples of ℓ gives values among 0, −ℓ^(k−1), and (ℓ−1)ℓ^(k−1), and specifically attains −ℓ^(k−1). CRT factors the sums for coprime orders and lets those minimal values be attained simultaneously. Thus D=g/h is the **least** positive integer clearing the projector for every integral input (choose coordinate basis inputs for necessity).

For a single registered integer prime tape d, feed DP_K d to the [unweighted score-switch compiler](https://github.com/eliottcassidy2000/math/blob/7490ff944f4592eba1b9e9e81e79e71325f9249f/research/dirichlet-grh-one-unweighted-tournament-triangle-deficit.md). Its triangle deficit is exactly (D²/g) times the sum of squared unnormalized Fourier coefficients over this orbit. A common centering offset cancels for m>1. For example at Q=17 the order-eight orbit has g=16, h=4, and needs multiplier 4, not 16; it is separate from the order-sixteen orbit even though both have conductor 17.

This is the finest character-block partition for rational Fourier projectors: applying an automorphism of Q(ζ_m), or of the splitting field for G, to a rational projector leaves its matrix fixed and permutes its character eigenlines; therefore a rational projector diagonal in the character basis cannot select only part of an orbit. This does not rule out more elaborate encodings using named algebraic coefficients or multiple measurements. The primitive-port Ferrers theorem concerns support of a pure-conductor witness; the present theorem concerns a rational spectral block and its exact integral conversion. No prime cancellation bound is obtained.

# Frobenius cannot preserve two evaluations that agree modulo the residue prime but separate at higher precision

The [signed one-seam tower](https://github.com/eliottcassidy2000/math/blob/8e879402817bc72987ad608af580a9c34adc28fc/research/one_seam_sharp_signed_height_and_frobenius_gluing_gate_20261214.md) exhibits the obstruction in B[t]/(t²−1). It survives arbitrary extra comparison coordinates so long as the two full evaluation maps still agree modulo the residue prime.

Let A be p-torsion-free and p-adically separated, with a Frobenius lift φ_A whose map on A/p is injective (as for the unramified Witt ring in the compiler). Let R have a Frobenius lift φ_R. If f,g from R to A are ring maps commuting with the lifts and f=g modulo p, then f=g exactly. This does not require R to be p-torsion-free, finite or smooth.

Proof: suppose f=g modulo p^k for k≥1. For any x, choose y with φ_R(x)=x^p+py. Commutation gives
```
φ_A(f(x)−g(x)) = f(x)^p−g(x)^p+p(f(y)−g(y)).
```
The right side is divisible by p^(k+1): use the binomial expansion and k≥1, including its last term. The left side is p^k φ_A((f(x)−g(x))/p^k) because a unital endomorphism fixes p. Cancel p^k and use injectivity modulo p. Thus the maps agree mod p^(k+1), and separation gives equality. The same argument with finite-depth compatibility yields finite-depth equality: if compatibility holds mod p^N, the evaluations agree mod p^N.

For the two sign charts at p=2, f(t)=1 and g(t)=−1. An extension keeping their reductions identical cannot repair commutation even modulo 4. This excludes not only the original common ring, but any enrichment that still uses two residue-indistinguishable evaluations to read signed and unsigned marks. To keep Frobenius equivariance by this strategy, the charts must already differ on some residue coordinate, or the target must leave the reduced unramified setting. This is not an obstruction to a correspondence with distinct residue tags, nor a theorem about global shtukas. Its relevance to the Gilbreath comparison is the same distinction between adding an ordered residue tag and asking an already merged read to recover the missing bit.

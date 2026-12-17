# Monic residue clusters separate derivative padding

**Object.** A fixed integral monic product and a budget for adding monic split factors, with a target depth of simultaneous derivative divisibility.

**Mechanism.** Factor by coprime residue clusters modulo p. The product rule and invertibility of the other factors modulo one cluster force derivative divisibility separately on that cluster. Inside it, translate to c+p u, keeping the degree and low power sums. A one-slot repair at the third derivative digit can fail because one square moment need not match the square of the required sum. Opposite residue classes cannot help.

**Gluing.** Every local padding minimum extends by blocks of p^r. For finitely many primes, the admissible global counts are exactly a CRT class above the maximum of the local minima. Once the count agrees, label slots locally and reconstruct each via CRT. This controls degree, not root height or nonvanishing. See [exact shallow-depth minima and 126-factor witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26a1209e9e8ac9a4f689f5c5a074f0fba199c1a9/sources/project11-split-product-exact-padding-degree-short-overlap.md).

**Transfer.** [Marked Ferrers CRT](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/ferrers-residue-crt-splits-matched-cuts.md) uses the related principle that coprime blocks split the test only after its arithmetic constraints are identified. Next test: restrict the padding itself to named irreducible factors, where CRT-gluing scalar root slots is no longer sufficient.

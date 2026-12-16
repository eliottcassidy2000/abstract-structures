# The integral contact-pencil quotient in all genera

Assume the [pole-contact setup](https://github.com/eliottcassidy2000/abstract-structures/blob/e9ca58895084aac15980405cf977d146dc022b63/abstract-concepts/project04-marked-pencil-pole-contact-exact-torsion-thickness.md): X/R smooth proper geometrically connected curve of genus g≥2 over a DVR, sections P_0,P of contact ideal (π^N) with N≥1 finite, L=O(P_0−P), and an integral basepoint-free canonical pencil s,t. Put M_m=H⁰(X,ω^(m−q)⊗L) and Q=M/(s,t)M. The pole-contact calculation and the [independent DVR-depth calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/81c1661322474931eae22df0061582b2fcd342c0/sources/project04-marked-pencil-arbitrary-dvr-depth.md) give the defect in the spaces of sections in degrees q and q+1. The **integral pencil quotient** instead has the following complete profile:
```
grade          q+1         q+2         q+3
Q              R^(g−1)     R^(g−1)     R/(π^N).
```
No other Q degrees are nonzero. In particular the higher torsion slot does not disappear in larger genus.

The grade-q module vanishes and all lower grades vanish. Sections of ω(P_0) are canonical sections, and their evaluation at P is d times ordinary canonical evaluation, where d generates the contact ideal. Consequently M_(q+1) identifies with the kernel of canonical evaluation at P. Its reduction inside H⁰(X_k,ω_k) is exactly the hyperplane W of forms vanishing at the common special point P_k: canonical evaluation over R is onto a free line, so its kernel reduces exactly. The identification on the special fiber uses L_k≅O, canonically after identifying the two equal divisors.

In grade q+2, target sections commute with base change and are free of rank 3g−3. Inside their special fiber the sole syzygies of the full pencil are (−t u,s u) with u∈H⁰(L_k)=k. Such a syzygy is in W⊕W only for u=0: at least one of s,t is nonzero at P_k. Therefore multiplication of the two copies of M_(q+1) is injective after reduction. Its cokernel is free of rank g−1. In grade q+3, the pencil sequence instead identifies the quotient with H¹(ω⊗L), exactly R/(π^N) by the moving-pole evaluation; H¹(ω²⊗L)=0. In all higher grades the same sequence has zero obstruction term by degree. This proves the profile. It uses the marked hyperplane W rather than just its rank, since the syzygy test is against a specific pencil.

This integral result concerns the quotient of the module before special-fiber base change. It does not identify that reduction with the pencil quotient of the special-fiber section module. It gives no comparison across unrelated primes or global absolute-shtuka construction.

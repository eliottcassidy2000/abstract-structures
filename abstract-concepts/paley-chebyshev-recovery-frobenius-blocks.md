# Recover Frobenius-field blocks without fixing the extension-degree residue

The [phase-locked trace law](https://github.com/eliottcassidy2000/math/blob/e6f1f1547da257f5a61eecc7503b7fd90d4dbd95/research/euler-paley-frobenius-phase-locked-blocks.md) identifies the local blocks when the degree is fixed modulo the unit orders. If the degree residue is not separated, ordinary covariance can vanish even within a block. There is a small uniform higher-moment repair:

- Over **all positive degrees**, use the two mixed Chebyshev moments of orders **4 and 6**. Two names have the same ordinary Frobenius field iff at least one of these moments is nonzero.
- Over **odd degrees**, orders **2 and 3** suffice.
- The largest needed order is sharp in each case among tests using mixed polynomial moments of separate degree at most that order, even if all lower orders are used. A single matching-order test works universally exactly at multiples of **12** over all degrees, or **6** over odd degrees.

These are limiting statistics of local reductions at a fixed prime. They do not recover rational rank or assert that every allowed block occurs in a specific face-alias family.

## Proof

For normalized trace x=cos θ, T_k(x)=cos(kθ), where T_k is the Chebyshev polynomial. For two ordinary curves over the same prime, orient their roots to the same prime ideal when the Frobenius field agrees, and let ζ denote their ratio, of order h∈{1,2,3,4,6}. Using the independent-field result and splitting into degree classes modulo the unit order, the mixed moment of T_k and T_l vanishes if k≠l (for positive k,l), or if the fields differ. In the same field, the matching-order moment equals
```
(1/2) mean_d Re(ζ^(kd)).
```
The means use the chosen degree progression. Over all degrees the mean is 1 exactly when h divides k and zero otherwise. Over odd degrees it is Re(ζ^k) if h divides 2k and zero otherwise. In the latter nonzero case ζ^k is +1 or −1, so the sign is retained even if both ordinary covariance and all smaller matching orders vanish.

The two stated sets of tests cover every h, and the divisibility conditions give the universal single-order statements. For sharpness, take ordinary j=0 sextic twists with Frobenius roots differing by a primitive sixth root at p≡1 mod 3 (for example p=7); such twists are realized by the six Kummer classes, since the automorphisms are rational and their Frobenius cocycles run through μ₆. Against an independent-field pair, all mixed moments below separate degree six on all degrees, or below three on odd degrees, agree for that pair. Indeed products of Chebyshev polynomials form a basis for separate-degree bounded polynomials, all unmatched orders vanish, and the matching orders below the stated cutoffs vanish too. Quartic twists of ordinary j=1728 at p≡1 mod 4 similarly show why three alone on odd degrees, or six alone on all degrees, are not universal. These necessity examples concern the class of ordinary elliptic reductions, not forced Paley face aliases.

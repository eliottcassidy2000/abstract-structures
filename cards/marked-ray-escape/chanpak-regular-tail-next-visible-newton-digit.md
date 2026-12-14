# The physical tail's exceptional clock has a rigid second coefficient

Use the [regular-tail higher-clock exceptional rule](https://github.com/eliottcassidy2000/math/blob/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60/research/chanpak_physical_tail_higher_prime_power_exception_20261214.md) and the [next coefficient of a normalized pure power](prime-power-parity-trade-second-newton-coefficient.md). Write q=p^e, b=q/p, and assume e≥2 and p≥7. In an exceptional row, d≡q−1 modulo φ(q), d≥q−1, and A+B≡0 mod p. Divide the signed histogram by its exact p-content. If U is its leading Newton coefficient, the *next* coefficient is exactly
```
 p=7:          3U,
 p≥11:         (31/35)U   in F_p.
```
This is independent of the depth along the exceptional progression and of the higher p-adic digits of the tail channel weights A,B, provided both are units.

To see this, modulo p the bracket is A·4^d times
```
 (1−Y)^d − (1−Y)(1−3Y/5)^d,
```
using d≡0 mod p−1. Also d≡−1 mod p. The coefficients in degrees one and two of the normalized bracket are 7/5 and 31/25. When p≥11 their ratio is 31/35. When p=7 the linear coefficient vanishes; the degree-three coefficient is 1−(3/5)^3+(3/5)^2=178/125. Its ratio to 31/25 reduces to 3 modulo 7.

Lower-degree bracket terms bearing an extra p can only contribute at order q−1 or above in the visible digit. The two coefficients in question lie at b+j−1 and b+j with j=2 for p=7 and j=1 otherwise, strictly below q−1. For the leading bracket power Y^(d+j), the normalized next coefficient relative to its leading unit is zero: it is a product of identical unit steps h=1, so the center correction vanishes by the linked pure-power formula. The subsequent bracket power has the same normalization sign and next order, so the bracket ratios above transfer unchanged. All still later powers have higher weighted order and cannot reach either degree.

Independent replay: 52 cyclic cases at p=7,11,13,17,19, with multiple exceptional depths and varying A,B, all confirmed the ratios. In particular at p=31 the second coefficient vanishes despite a nonzero first one. These are physical marked ascent histograms when the appropriate tail is supplied, not a selector for ordinary Hamilton counts or a Gilbreath proof.

# At small critical moduli the moving crossing beats the third harmonic

This complements the [large-modulus wrapped-image correction](https://github.com/eliottcassidy2000/math/blob/9944204f11cdee4a5873513a7e22cb5f99257daa/research/nemenyi-pascal-wrapped-normal-sharp-large-modulus.md) to the [critical carry-residue profile](https://github.com/eliottcassidy2000/abstract-structures/blob/0e1702dc4e0275ecf3ac0e20854b0dc1cbfeb3b5/abstract-concepts/pascal-row-residue-critical-wrapped-normal-profile.md). Put r=exp(−2π²/c²), where c is the modulus divided by the carry standard deviation. At c→0 the limiting TV profile is
```
 2r/π + r^7/π − 2r^9/(3π) + O(r^13).
```
There is no r^4 correction, even though the second Fourier harmonic has that size. Instead it moves the density crossing and produces the positive r^7 term, which is larger than the direct third-harmonic contribution.

Indeed, in angular coordinates the excess density is 2Σ_(n≥1)r^(n²)cos(nθ). For small r it is strictly decreasing on (0,π): use |sin(nθ)|≤n sin θ and bound the derivative tail by Σ_(n≥2)n²r^(n²), which is o(r). Thus there is one crossing θ=π/2−δ on that interval. Its equation is sin δ−r³ cos(2δ)−r⁸ sin(3δ)+O(r¹⁵)=0, giving δ=r³+O(r⁹). Integrating the positive arc gives (2/π)Σ r^(n²)sin(nθ)/n. The first two terms together are r+r⁷/2+O(r¹³): substitute δ and complete the square in −rδ²/2+r⁴δ. The third term is −r⁹/3+O(r¹⁵); all later terms are O(r¹⁶). This is an expansion of the limiting TV profile, not a finite-row uniform error estimate.

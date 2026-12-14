# The same physical Hamilton cube has a sharp thirteen-clock lift

Extend the [physical strong-tournament affine cube](https://github.com/eliottcassidy2000/math/blob/91cc64d4cfa55eb6f7f28126a20bf2569ea63926/research/chanpak_physical_affine_cube_prime_power_trade_20261214.md) beyond its 7-adic charges. For k≥2 and n=k−i≥1, sum the geometric progression in its marked increment:
```
 g_i = (15^(k−2)/67) · (1096+1785·(72/5)^n).
```
The terminal increment 2·15^(k−1) is a 13-adic unit. At 13, the ratio 72/5 has order six and the zero bracket is reached exactly at n≡3 mod 6. Modulo 169 the same ratio is 82 and 82^6=157=1+12·13 mod 169. Thus exponent n=3+6u has a unique lifting residue u mod 13; direct substitution gives n≡21 mod 78. For every higher power, binomial expansion (or LTE) then gives exactly one lift among the thirteen candidate exponents. No logarithmic sign assumption is needed.

Consequences on **ordinary** Hamilton counts:
- The signed even-minus-odd histogram vanishes identically on the pure 13 clock as soon as k≥4, because a physical increment is zero on the clock.
- It vanishes identically on the pure 169 clock exactly when k≥22. For 2≤k≤21 no step is zero there and the charged weight is S=k+12 floor((k+2)/6). The visible 13-adic content exponent is max(0,floor((S−13)/156))=0 throughout that range. Thus the first disappearance on the 169 clock is an actual vanished factor, **not** accumulation of common 13-content.
- More generally on the 13^b clock the first zero factor occurs once k reaches one plus the smallest positive lifted exponent n_b. Before that point compute S as k plus Σ_{j<b}(13^j−13^(j−1)) J_j, where J_j counts the lifted exponent class in 1,…,k−1. Apply the [prime-power carry theorem](https://github.com/eliottcassidy2000/math/blob/6b63f78b2902f3978b0a9717bd2c1109b62e2357/research/gilbreath_parity_trade_all_prime_power_digits_and_support_20261214.md) to this exact S. This distinguishes zero-factor disappearance from divisibility at every clock.

For a cross-prime check, on the mixed clock 7^b·13^a every marked increment is a 7-unit. The primitive 13^a component therefore receives precisely J_a unit charges for the 7-content formula; none of the other steps contributes to its first visible order. In particular one can retain a nontrivial 7-adic trade on a mixed clock even when the projected pure 13 histogram is identically zero. This is a symbolic comparison of physical counts, not a Chan–Pak selector: the old 3-divisor restriction has not changed.

Replay the low lifts by enumerating n on the six-cycle modulo 13 and the 78-cycle modulo 169. The modular slope computation proves the infinite uniqueness, and the geometric closed form uses only the already verified physical arc increments.

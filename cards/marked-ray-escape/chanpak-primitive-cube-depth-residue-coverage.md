# Varying the primitive cube depth restores all 101-adic unit residues

The [primitive physical cube](https://github.com/eliottcassidy2000/math/blob/be48bd6e0e2558ea76708dbf39f5a5cd462e7cf0/research/chanpak_primitive_physical_cube_101_adic_cantor_selector_20261214.md) has a thin normalized binary Cantor image at each depth. For **ordinary unnormalized counts**, varying the depth fills every 101-adic unit class at every finite precision. This already works with all switches off. It does not fill the nonunit residues, and it does not realize a specified integer count.

Put p=101 and Q=1372 as in the cube. The baseline satisfies
```
 C_k ≡ Q^(k−2) C∞ mod 101^a  whenever k≥a+2,
 C∞ = 625·541 / (1−101/Q)^2,
```
with C∞ a unit. The normalized Cantor family keeps this same factor for the all-zero switch word. Now Q≡59 mod101, with Q^50≡−1 and Q^20≡84 mod101. These exclude the two maximal proper divisors of 100, so Q has order 100 modulo 101. In addition Q^100≡7374=1+73·101 mod 101². The binomial lift shows ord_(101^a)(Q)=100·101^(a−1) for every a≥1. Multiplication by this same Q, not assignment of a new phase per bit, is the depth move. Consequently for any unit z mod101^a there is exactly one depth class
```
 k−2 ≡ log_Q(z/C∞) mod (100·101^(a−1)).
```
Every representative with k≥a+2 is an actual archived strong tournament with the demanded residue. A complete consecutive period of such depths gives all units exactly once, without using any switch. Adding the first a switch bits gives 2^a realizers for every unit residue in a complete set of depths (one depth per fixed prefix), if both depth and prefix are recorded. The sizes are 7k+1, so the result is an explicit finite residue selector with size cost O(101^a), not a small bound for realizing exact target counts.

This is why the thin **normalized** image does not obstruct unnormalized finite unit coverage when depth is allowed to move. It also does not contradict the primitivity statement: for k≥3 the stable modulo-101 outputs are always units before and after multiplying by Q^(k−2). The first coefficient equivalent to a marked direction in the four-vertex chart is the same sheet multiplier at each retained precision; it cannot be chosen independently in higher digits. This is a physical Chan–Pak residue statement only, not a proof of the desired exact count spectrum or of Gilbreath.

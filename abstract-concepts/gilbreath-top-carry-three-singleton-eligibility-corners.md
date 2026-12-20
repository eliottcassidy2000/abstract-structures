# Only three top-layer eligibility bits can change alone

This sharpens [the odd-site register](https://github.com/eliottcassidy2000/math/blob/a2f335e32b67181398a031108d2064f5d4c2cf88/research/weil-gilbreath-top-carry-eligibility-odd-site-register.md), also [independently identified by Hadamard](https://github.com/eliottcassidy2000/math/blob/9a6e1ed0c605facb1bdd68ae66ed8b2389b3c2b2/research/hadamard-gilbreath-max-carry-activation-odd-site-compression.md). At depth 2^k−1 with k≥3, exactly **three** of the 3^(k−2) top fold eligibility coordinates can flip by themselves on formal odd inputs. They are the three corners of the reflected Rule 90 copy. For k=2 there is just one coordinate.

Use the same bracket y^(M−u)(1+y)^(u+v), M=2^(k−2)−1, u&v=0. With A=y, B=1+y and C=y(1+y), its factor at bit b is A(y^(2^b)), B(y^(2^b)), or C(y^(2^b)), respectively for the three choices (u_b,v_b)=(0,0),(1,0),(0,1). Calling two-digit products XY = X(y)Y(y²), direct GF(2) multiplication gives
```
AC + BA + BC + CA = 0,
AB + AC + BC + CB = 0.
```
Every mixed ordered digit pair occurs in at least one relation. If an address is nonconstant, choose two adjacent unequal digits, substitute y→y^(2^b) in the relevant relation, and multiply by all the other factors of the address. This gives a check through that slot, so no codeword can flip its eligibility alone.

For the constant B address the constant-coefficient read is 1 there and 0 at every other address. For constant C, the coefficient at the largest degree 2M is unique. For constant A, evaluation at y=1 is 1 there and 0 elsewhere. These three functionals can be supplied by formal odd-indexed input marks because the paired input coordinates are freely specifiable. Thus these are the only singleton toggles. At depth 15 the three corners are (0,7),(6,1),(6,7). The [actual one-slot change at (6,3)](https://github.com/eliottcassidy2000/math/blob/9c469857711c8abdf3075f83a551a394ad90e025/research/fermat-gilbreath-third-carry-all-mod4-one-slot.md) is therefore emphatically a **sign** change at fixed *eligible* support, not a lone eligibility change. This does not impose the formal code's parity checks on the negative-part mask or establish any prime-2 wall estimate.

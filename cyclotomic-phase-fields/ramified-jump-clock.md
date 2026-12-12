# Each heat character has a repunit clock for its missing precision digits

This is a consequence of the [exact prime-conductor physical lift](https://github.com/eliottcassidy2000/math/blob/a526394e96f229ff6ad87d93e9d0c41fdc611471/05-knowledge/results/exact_physical_heat_moment_character_lift_20261212.md), not an extension to arbitrary composite conductors. Fix an allowed nonconstant character a, a positive multiple of |<−1,2>| with a≤p−2. Let E_a(R) be its required p-adic valuation at moment cap R.

There is no change except when R=a+1+i(p−1), i≥0. At that moment the jump of E_a is exactly 1+v_p(R−1), because the newly included falling-factor term in the lift is a+i(p−1)=R−1. Thus for each s≥1 the first jump of size ≥s+1 occurs at **R=ap^s+1**, and these jumps repeat, at that minimum size or greater, every p^s(p−1) moments. The first such jump has size exactly s+1 since p∤a. Equivalently the step index i lies in the single congruence class
```
i ≡ a(1+p+⋯+p^(s−1)) mod p^s.
```
Indeed p^s must divide R−1, and R−1≡a mod p−1. Writing R−1=p^s u, and using p^s≡1 mod p−1, shows that the first positive u is a, then u increases by p−1. The index i of the first admissible moment is the displayed repunit address.

This gives a finite closed expression without any cyclotomic computations after the character is marked:
```
E_a(R) = Σ_(s≥0, ap^s+1≤R) (1 + floor((R−1−ap^s)/(p^s(p−1)))).
```
At conductor 17, a=8 gives the first two larger-than-unit jumps at 137 and 2313: their minimum depths are respectively two and three, attained exactly. At 31 the two labels a=10 and a=20 give first jumps 311 and 621, then 9611 and 19221. Across different a the jump supports are disjoint, even after reduction modulo p−1. This is an exact distinction between the ordinary folded phase ledger, which pays one digit at the successive marked moments, and the legal physical lift, which pays additional digits at nested repunit addresses.

The same formula can be read backward. Given p and a, the first jump of size s+1 or more tells the least moment cap at which that many digits are consumed in one step. This concerns the exact image lattice with free filter, not the smallest filter or minimal positive visible mass needed for an individual witness.

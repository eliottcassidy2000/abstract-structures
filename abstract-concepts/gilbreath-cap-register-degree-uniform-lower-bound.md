# A uniform degree lower bound for the bounded fold register

The [eventual-polynomial register census](https://github.com/eliottcassidy2000/math/blob/f58b362e34da3fa1efeee552cdc095f34803a71b/research/gilbreath-cap-limited-fold-register-all-length-census.md) bounds its degree at fixed cap c by c+1. A deterministic lower bound valid for every c≥1 is **floor(c/2)+2**, capped at c+1. More explicitly, let d be this smaller value. Then for n≥2c,
```
N_c(n) ≥ binom(n−2c+d,d).
```
This exhibits growing degree without enumerating the transfer automaton. It does not claim maximal degree beyond the known small caps.

Use the base word (c,c,c−1,c−1,…,1,1). For a fixed initial height x, each gate pair (a,a) begins at x and maps it to (|x−a|,x) if a≥x, or to (x−a, |x−2a|) if a<x. Thus the pair does **not** in general return x for a<x. To analyze its effect, note that for any entering y with y>a, both outputs of the pair are strictly below y (since 0<a<y and |y−2a|<y). More generally a single gate a≤x−1 cannot increase any height already strictly below x to x.

For every initial x≥ceil(c/2), x>0, the maximum over the entire word is x and its last occurrence is at the end of the pair (x,x): earlier gates a≥x return x at the end of every pair and their intermediate value a−x≤x; all later gates are below x and never reach x again after leaving it. Starting at zero, the maximum c is attained exactly at the first gate when c≥2, since its pair returns to zero and all later gates are <c. These last addresses are distinct, positive, and supply floor(c/2)+2 marks for c≥2 (for c=1, the two marks at times 1 and 2 are distinct as well).

Insert any number of zero gates immediately after each of these d marked times. Zero is the identity and only stretches the last-visit addresses: no new heights are created. The d shifts are cumulative sums of the inserted lengths at or before the respective marks, so the marked addresses distinguish all insertion vectors with total ≤n−2c. Put the rest of the required padding at the end, where it cannot change the chosen last addresses. Caps 1 and 2 are supplied directly by the exact formulas in the cited census, which exceed the displayed binomial bound for n≥2c.

For c≥3 and x≥ceil(c/2)≥2 the marked pair is never terminal, and the strict inequality at the end required for padding holds for every marked trajectory. Then the binomial count is immediate by stars and bars. This is a register-width theorem, not a bound on the infinite prime wall.

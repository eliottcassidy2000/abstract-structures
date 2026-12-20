# The greedy CRT cap error has an exact first correction

The [effective finite roster](https://github.com/eliottcassidy2000/math/blob/3a3fd3ca2930e521b27a89cb76f868283bd2c0a5/research/gilbreath-crt-effective-finite-optimizer-roster.md) reduces the crossover to finitely many exact greedy continuations but does not decide ties. Each continuation has a much narrower certified numerical enclosure than the raw remaining-fractional-mass interval. This uses the [explicit cube entrance](https://github.com/eliottcassidy2000/math/blob/5d7cdd0bf9aa059c263fa3110a78106ae55d8c1e/research/euler-gilbreath-crt-greedy-explicit-cube-entrance.md), with the same hypotheses and constants.

Write S_n for prefix mass, t_n=U_n/V_n for its fractional remainder, B_n=S_n+t_n for its upper cap, a for its next greedy weight, and Λ for the completed sum. The cap update gives the exact one-step debit
```
δ_n = B_n−B_(n+1) = (−W_n/V_n) a t_(n+1).
```
In particular, if t_n is below the explicit cube entrance,
```
B_n − 4000 t_n^(7/3) ≤ Λ ≤ B_n,
δ_n ≤ B_n−Λ ≤ δ_n + 4000 t_(n+1)^(7/3).
```
The first interval needs no additional prime search beyond the current prefix; the second uses one. They may be intersected with any other valid bounds.

To prove these estimates use t_(j+1)≤32t_j^(4/3)≤t_j/2, a≤t_j, and −W_j/V_j≤36/0.4=90. Thus δ_j≤2880t_j^(7/3). Summing the geometric majorant gives at most 2880/(1−2^(−7/3))·t_n^(7/3)<4000 t_n^(7/3). The caps converge to Λ by the greedy theorem, so exact telescoping gives both intervals. A purely rational outward enclosure can replace t^(7/3) by any verified rational upper bound on its cube root representation.

Moreover the leading debit is truly leading: −W_n≥1/8 and V_n≤16, so δ_n≥a t_(n+1)/128. The cube estimate gives a≥t_n/2 and hence
```
(B_n−Λ)/δ_n = 1+O(t_n^(7/9)).
```
For this use 4000 t_(n+1)^(7/3)/δ_n = O(t_(n+1)^(4/3)/a). The exponent follows by substitution. Equivalently the first named omission from a fractional cap is controlled by the product of its next prime weight and the subsequent fractional remainder, not only by an undifferentiated quadratic error.

This proves faster certified interval comparison for the fixed-carrier CRT model. It does not separate identical real branch values or establish actual consecutive-prime realizability.

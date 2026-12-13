# Recovering the projective triple sign after even base extension

[Fermat's marked obstruction](https://github.com/eliottcassidy2000/math/commit/65321cae3b321ac4bdfa17e59432833086f25867) survives extension of scalars, but Euler's quadratic triple sign becomes trivial on the original points if recomputed in an even-degree extension. There is an exact way to retain the sign without treating it as an unrelated extra bit: keep the **base Frobenius action on the square-root line**, not the extended quadratic character.

Let q be odd and let u,v,w be distinct F_q-marked points of the projective line. Choose base-field lifts and form Δ=det(u,v)det(v,w)det(w,u)≠0. In F_(q²), choose s with s²=Δ. Then
```
s^q/s = Δ^((q−1)/2) ∈ {+1,−1}.
```
Changing s to −s does not change the ratio. Rescaling the three base lifts multiplies Δ by a square, so it multiplies s by a base scalar up to sign and leaves the ratio unchanged. A base projective transformation with determinant δ changes Δ by δ³, and the ratio is multiplied by χ_q(δ). Thus the sign is compatible with the original determinant twist and composes multiplicatively. For any even extension the ordinary quadratic character of Δ there is +1; the base Frobenius mark still recovers the original sign. Norming the original Δ from that extension does not fix the problem, since its norm is the corresponding even power.

**Golden realization.** The [golden icosahedral packet calculation](https://github.com/eliottcassidy2000/math/commit/38ba46c884e116773d043bbbdd094659821c2b9b) has Gram matrix G with diagonal 1 and off-diagonals ±1/√5. Away from 2 and 5, reduce the two projectors G/2 and I−G/2 in a residue field containing √5. At an inert prime, base Frobenius exchanges these complementary rank-three subspaces; after even extension both are individually visible and the extended Frobenius fixes both. At a split prime the base Frobenius already fixes each. This is a concrete example of the same descent datum: the pair is there upstairs, but its base permutation is the observable. It does not prove a global descent or an absolute shtuka construction.

**What the encoding requires.** The base field and its Frobenius must remain registered. Without them the signed one-dimensional transport is lost. This repair applies to the quadratic triple-sign observable, not to deciding Fermat's simultaneous incidence equations; those retain their own marked linear data.

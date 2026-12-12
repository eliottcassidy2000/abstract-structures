# Four signed orbits: a real rail and a Gaussian rail joined modulo two

The [three-orbit Eisenstein minimum](https://github.com/eliottcassidy2000/math/blob/66244eadee8ce8b88a4d36cb7f26f266af04409a/05-knowledge/results/three_orbit_heat_imbalance_eisenstein_exact_minimum.md) has a four-orbit counterpart, but it is not a direct sum of independent character minima. For a prime conductor p with [F_p^×:<−1,2>]=4, put h=(p−1)/4 and order the four cosets by a generator of their quotient. Use the exponents E_a(R) in the [physical character criterion](https://github.com/eliottcassidy2000/math/commit/a526394e96f229ff6ad87d93e9d0c41fdc611471/05-knowledge/results/exact_physical_heat_moment_character_lift_20261212.md), and abbreviate E_j=E_(jh). Let i be the Teichmüller fourth root obtained from that generator. Name the conjugate Gaussian primes over p so that the evaluation of I↦i in Z_p corresponds to mathfrak p, where I²=−1.

Write the signed weights as (v0,v1,v2,v3) with sum zero. The exact integer coordinates are
```
x=v0+v2,   y=v0−v2,   z=v1−v3.
x ≡ y ≡ z mod 2.
```
The quadratic character is 2x up to a p-adic unit; the two other characters are y+iz and y−iz. Therefore the physical character theorem imposes precisely
```
x ∈ p^E_2 Z,     y+Iz ∈ mathfrak p^E_1 · bar(mathfrak p)^E_3.
```
A cyclic coordinate reversal can interchange labels 1 and 3, with no change to the optimization. The common parity is not a ramification constraint at p; it comes from reconstructing the four integer entries as (x+y,−x+z,x−y,−x−z)/2. Both conditions are needed. The normalized positive folded mass is exactly
```
( max(|x|,|y|) + max(|x|,|z|) )/2.
```

## The exact finite minimum decomposes into three options

Set P=p^E_2 and let L be the Gaussian ideal above. The least positive folded mass among nonzero vectors is the minimum of:
- **Pure real rail:** 2P, attained with y=z=0 and x=2P.
- **Pure Gaussian rail:** min over nonzero (u+Iv)∈L of |u|+|v|, attained by x=0 and y+Iz=2(u+Iv).
- **Coupled odd rail:** min over y+Iz∈L with y,z odd of [max(P,|y|)+max(P,|z|)]/2, attained by x=P.

Indeed parity even allows decreasing |x| to zero whenever the Gaussian rail is nonzero; if it is zero the real rail must be nonzero even. Parity odd requires |x|≥P, and decreasing it to P cannot make the objective worse. For any concrete p,R the search is finite: the first candidate 2P bounds the other searches, giving |u|+|v|≤2P and |y|,|z|≤4P. The result prices the normalized signed imbalance, not the mass of a least nonnegative pair of full block inventories.

As one exact consequence, if P=1, the minimum drops from 2 to 1 only in the unramified case E_1=E_3=0. In the odd branch mass 1 forces |y|=|z|=1, with Gaussian norm 2, so no prime over p≥5 can divide it. In the even branch mass 1 requires a Gaussian unit, with the same exclusion. Once a ramified digit has appeared in either Gaussian coordinate while the real rail remains free, the optimum plateaus at 2: the real direction shelters the imbalance. This is why evaluating all three characters separately is not equivalent to optimizing the whole four-orbit phase.

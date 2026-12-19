# One positive-shell theorem for the moved tetrahedral and reserved octahedral charts

The same real estimate applies to [Shannon's unit singleton repair](https://github.com/eliottcassidy2000/math/blob/16cc5a42ee232b610388d19b2aa22ee5420da546/research/shannon-pollock-unit-singleton-repairs-pinned-cube.md) and [Nemenyi's nonpaired octahedral Pell branch](https://github.com/eliottcassidy2000/math/blob/d311dc041e27bc05f63276c9fa127399558a13f4/research/nemenyi-pollock-octahedral-nonpaired-five-cube-pell.md). It extends [the pinned cube positivity bound](https://github.com/eliottcassidy2000/abstract-structures/blob/e7bf505340f3f98a0d849a8fff387b867e30d8a8/abstract-concepts/pollock-pinned-fcc-shell-exact-positive-region.md) without applying an integer-FCC parity condition to quarter-integral centers.

Let A>0 be the mean of four flexible indices and put X=a₁+a₂−2A, Y=a₁+a₃−2A, Z=a₁+a₄−2A. Then a₁,…,a₄ are A plus the four even-sign deviations (±X±Y±Z)/2. Consider the real surface

    X²+Y²+Z²+XYZ/A = ρ A²,     0≤ρ≤4/9.

Every solution has either all |X|,|Y|,|Z|≤A√ρ or all |X|,|Y|,|Z|>2A. If |Z|≤2A, the remaining quadratic form is positive semidefinite and implies |Z|≤A√ρ. Now that form is at least (X²+Y²)/2, so each other coordinate is less than 2A. Repeating gives all three inner bounds. Any nonnegative quartet lies inside: pair sums 2A±X (and analogues for Y,Z) cannot be negative.

On the inner box the quartet is nonnegative already from A−3A√ρ/2≥0. More precisely its least possible index is A(1−h), where h∈[0,1] uniquely satisfies

    4h²−8h³/9 = 3ρ.

Indeed if the smallest is A(1−h₀), the other three average A(1+h₀/3). Convexity of x³ gives Σaᵢ³≥A³(4+4h₀²−8h₀³/9); direct expansion gives Σaᵢ³=A³(4+3ρ). Equality is obtained on the real shell at X=Y=Z=−2Ah/3. Since the left side evaluated at 2/3 is 368/243>4/3, **every flexible index exceeds A/3**.

## Moved tetrahedral singleton

Take F(x)=(x³−x)/6, d∈{−1,0,1}, singleton y=m+d, and A=m−d/4, so the total index stays 5m. The equation for m³ has

    ρ = (m³+5m−15md²/4−15d³/16)/(3A³).

For m≥5 this lies in [0,4/9], hence every inner quartet in the correct integer coset has aᵢ>A/3≥19/12>1. For d≤0, the numerator is ≤m³+5m and A≥m, giving ρ≤2/5. For d=1, use numerator ≤(21/20)m³ and A≥19m/20, giving ρ≤2800/6859<4/9. The integer coset is imposed by requiring all aᵢ given by the inverse formulas to be integers; equivalently X,Y,Z∈Z−2A and X+Y+Z≡−2A mod 2. For d≠0 the three coordinates are half-integral, not the literal unshifted FCC parity lattice. Shannon makes every local congruence soluble with one choice of d, but that does not imply the inner box has a global point.

## Reserved octahedral triple

For the target 5m³ with reserved terms m−1,m,m+1 the mean is A=m and ρ=(1−19/m²)/6, in [0,1/6] for m≥5. The correct coset is ordinary FCC. Every integral point in the inner box yields seven positive octahedral indices; distinctness would require a separate test. The sharp real lower index ratio tends to the solution 1−h of 4h²−8h³/9=1/2, a stronger positivity margin than for the pinned tetrahedral cube. Hence Nemenyi's nonpaired obstruction and Pell solutions live in precisely the box whose points are automatically positive, not in a chart requiring an additional sign search.

## Exact moved-singleton test for the four obstructed classes

For the four classes 2,11,16,25 mod 27 where the pinned model fails locally, scanned every root from 5 through 1500: 221 roots, 14 with exact repaired representations, 15 sorted positive packets. The roots are 52, 65, 205, 259, 686, 835, 862, 880, 1010, 1082, 1105, 1177, 1339, 1393. First hits by class: 1010 for class 2, 65 for 11, 205 for 16, and 52 for 25. Thus the shift does more than fix congruences, but it is not a universal global repair even among these four classes.

For exact replay, write a=4m−d, b=(16m³+80m−60md²−15d³)/3 and (x,y,z)=2(X,Y,Z). Then the shell equation is a(x²+y²+z²)+2xyz=b, with coordinate bound L=floor√(b/a). Signed coordinate permutations with an even number of sign changes permit 1≤x≤y≤|z|≤L since each coordinate is odd in these classes. For each positive odd x,y test whether (xy)²−a(a(x²+y²)−b) is a square H². The only possibilities are z=(−xy±H)/a. Keep integer z with y≤|z|≤L and a+x+y+z≡0 mod 4. Convert to the four index numerators (a±x±y±z)/4 and check exact cubic equality and positivity. This uses integer-sized values below 2^53 in the stated scan.

First examples (sorted shifted indices, including the moved singleton): 52:38,39,53,56,74; 65:40,58,64,72,91; 205:119,191,206,225,284; 1010:576,1003,1009,1057,1405. This concerns one fixed total-index and singleton prescription, not a failure of an unrestricted five-term decomposition.

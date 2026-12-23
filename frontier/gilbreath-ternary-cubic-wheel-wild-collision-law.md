# Exact ternary collision law for a depressed cubic wheel

For a 3-adic unit c and integer v≥0, put f(x)=x³+3^v c x and M(v,c,k)=3^(−k) Σ_y #f⁻¹(y)² mod 3^k, with fibers counted before squaring. Thus M/3^k is the probability that two independent uniform positions coincide in value. This is the characteristic-three complement to the [good-prime cubic wheel law](gilbreath-cubic-wheel-critical-fiber-moment.md), not a prime adjacency claim.

Exact recursion:
- k=0: M=1.
- v=0 and k≥1: M=1 for c≡1 mod 3 and 3 for c≡−1.
- v≥1 and k=1,2: M=1,3 respectively.
- v≥2 and k≥3: M=2+3M(v−2,c,k−3). The same recurrence and small-k values work for the pure cube (v=∞).
- v=1 and k≥3: M=3 if c≡1 and M=4k−5 if c≡−1.

Proof. The v=0 derivative is a unit and every mod-3 branch lifts bijectively; the map mod 3 is multiplication by 1+c. For v≥2, write x=ε+3z, ε=±1, on the unit branches. After subtracting f(ε) and dividing by 9, the resulting polynomial is linear with unit coefficient modulo 3 and has unit derivative. It therefore fills one class modulo 9 bijectively in the rescaled coordinate. At k≥2 each of the two unit branches contributes 1 to M. For x=3z, f(3z)=27[z³+3^(v−2)c z]. At k≥3, multiplicity scales by 9 and the number of output digits falls by 3, giving the factor 81/27=3. At k=2 the nonunit branch instead contributes 1. For v=1 the nonunit branch is 9(cz+3z³), giving 1 at k≥2. The unit-branch linear digit test still works for v=1, c≡1.

For v=1, c≡−1 choose the two 3-adic roots ρ of ρ²=−c. Within each disk x=ρ+3z,

    f(x)=f(ρ)+27G(z),   G(z)=z²(ρ+z).

The two disks have disjoint images mod 3. Modulo 3, G has two occupied classes: 0 with a double and a simple preimage, and 2ρ with one simple preimage. On the critical z≡0 branch, the unit 1+z/ρ has a unique square root ≡1, and z↦z√(1+z/ρ) is a digit-by-digit bijection. This gives exactly the square-map law of the good-prime calculation, now with one double-root class rather than a general discriminant count. At j≥1 the normalized second moment for G is (5+2(j−1))/3. At j=0 it is 1. Each of the two disks contributes 3 times that moment at j=k−3, because the 27 output scaling gives 9-fold multiplicities. Adding the nonunit branch gives 4k−5 for k≥4 and 7 at k=3, also 4k−5. At k=2 each disk is constant with three preimages, giving the stated small-k case.

The first genuinely nonconstant wild moment sequence is therefore 1,3,7,11,15,… from depths 1 onward. It comes from a three-digit rescaling followed by a quadratic branch, not simply from continuing the triple-root scaling forever.

Exact replay: all 1,400 combinations 0≤v,k≤9 and 1≤c≤20 prime to 3 (4,133,360 output cells) matched direct enumeration. Scope: depressed cubics of this form only; general integral cubics need not admit an integral depression at 3.

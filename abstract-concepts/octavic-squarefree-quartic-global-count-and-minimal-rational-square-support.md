# The full squarefree quartic track and its cheapest rational square lift

Take s≥8, A=s²−2, B=(s+1)²−2, retaining parameters for which both positive integers are squarefree, without removing any prescribed squares. This is the [even-return quartic family](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d6c801f4c73b5742c01de7dc0392a2406018d6e3/sources/octavic-quartic-positive-density-and-discriminant-count.md) F_s=Q(√A,√B), at β=(9−(2s+1)²)/2. The chart allows algebraic-unit coordinates, but the rational coefficient ratios of a square lift require a specific nonempty support; see the [exact square test and fourth-power veto](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0e6fa0f26af6fa351da0ee077d78f5027a5ce3f3/sources/octavic-even-return-empty-rational-support-square-and-real-fourth-gates.md).

## Injectivity without marks; ordered count with marks

Put G=gcd(A,B), either 1 or 7. The three intrinsic positive squarefree radicands of quadratic subfields are A,B,AB/G². The last is strictly largest since A>49. The two smallest recover the parameter s, even across discriminant strata.

Exactly four residue classes mod 49 (9,10,38,39) violate squarefreeness at 7. Among the other 45 classes, 28 have neither factor ramified, 12 have one factor ramified, and five have both factors ramified (G=7). In finer notation US/UN for unramified square/nonsquare units and RS/RN for ramified classes with square/nonsquare unit part, the ordered table is:
```
UN/UN 14 ; UN/US 7 ; US/UN 7
US/RS 3 ; US/RN 3 ; RS/US 3 ; RN/US 3
RS/RS 2 ; RS/RN 1 ; RN/RS 1 ; RN/RN 1.
```
This is the ordinary squarefree track, so the higher-digit fully split 7-lifts that remove a forced square are outside it.

Let D=∏_(p odd, p≠7, p≡1 or 7 mod 8)(1−4/p²). The [effective two-quadratic sieve](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3bc43c4f25d57af4fab7da28e0a6243e85bd7962/sources/ramanujan-octavic-quartic-marked-ramification-effective-count.md) gives D/49 per retained residue class and error O_ε(X^(2/3+ε)) for s≤X. With Disc(F_s)=64(AB/G)², invert the two cutoffs separately and use intrinsic injectivity. The number with discriminant ≤Y across **the whole ordinary squarefree track** is
```
D(40+5·7^(1/4))/(49·8^(1/4)) · Y^(1/8) + O_ε(Y^(1/12+ε)).
```
The doubly ramified proportion is 1/9 in parameter order but 7^(1/4)/(8+7^(1/4))≈0.1690 in discriminant order. For the refined table multiply the last row's weights by 7^(1/4) before normalizing. This counts only this subfamily, not all comparison fields.

## Minimum rational square-support radical

Let E be the even one of A,B. Require rational dyadic-unit coefficient ratios and define their support radical as the product of odd primes with nonzero valuation in any ratio. The marked cross ratio is −2 times a square in F_s, while the within-pair ratios are already squares. A cross coefficient C can work iff −2/C belongs to a rational squareclass with square root in F_s. It has odd dyadic valuation, and total reality excludes negative classes. The only choices are the two even quadratic radicands E and AB/G². All odd primes dividing the chosen squarefree radicand must appear in C with odd valuation. Conversely choosing C=−2/E (same cross coefficient for the two slots in its pair) suffices.

Thus the minimum support radical is exactly E/2, since AB/(2G²)>E/2. In each G stratum it is asymptotic to [√G/(4√2)] Disc(F_s)^(1/4). In particular none of these fields has a square lift with empty rational support, even though all have the original algebraic-unit coordinates. The negative-β real obstruction separately bars rational dyadic-unit fourth-power lifting. Neither condition concerns enlarged fields or constructs a shtuka.

## Transfer back to prime windows and three archive checks

For the [variable-height Gilbreath wheel](https://github.com/eliottcassidy2000/abstract-structures/blob/03beddf50fe260838053b80c7589691aa8190010/abstract-concepts/gilbreath-variable-hidden-switch-common-prime-wheel.md), write u=S/H mod p for p≥11. Its two midpoint roots −u−a (a=0,1) coincide with a destination root −(u+b)/2 exactly when u=b−2a. The prior start and its two preceding padding points are units, so u∉{0,1,2}. An ordinary switch (b=1,2,3) therefore forbids four residues if u=−1 or 3 and five otherwise. A final switch (b=1,…,6) forbids six at u=3,4, seven at u=−1,5,6 and eight otherwise. As with the A/B collision at 7, keep the shared residue before charging two independent constraints. This does not manufacture consecutive primes or bound the wall.

- [Square-sum Pell arrival clocks](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/05-knowledge/results/session32_square_monster_20261023/PELL_ARRIVAL_CLOCKS.md): equal graph degree can hide a changed neighbor. Equal 7-discriminant exponent can likewise hide a different marked ramification branch.
- [Nodal Kummer packets](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/07-reflections/incoming-agent-signals-cube-packet-pell-return-and-nodal-closures-20260823.md): a valuation gap distinguishes lift classes. Here the odd valuation of −2/C determines exactly which two intrinsic quadratic classes can carry the lift.
- [Ogg cubic branch ports](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/05-knowledge/results/cubic_ogg_cycle_ports_20261130/OGG.md): retain named sheets separately from counts of covers. In the present family the field itself recovers the two small radicands before the marked count is made.

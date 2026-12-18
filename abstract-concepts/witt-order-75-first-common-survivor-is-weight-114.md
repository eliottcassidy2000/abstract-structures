# The original three-sector order-75 test first survives at weight 114

This closes the weight-113 boundary left by [Ramanujan's exclusion through 112](https://github.com/eliottcassidy2000/math/blob/d92c7fdca0b507387fe80b687bc43790664983a5/research/ramanujan-witt-order-75-no-three-sector-through-112.md). We use the same characteristic-five, e=2, depth-three and raw cutoff 75 in all three sectors. We do not rotate or assume any individual slot ceilings. Write the Witt slots X,Y,U=X−Y and heads x,y,u=x−y; tails have weights 5 and 25. The exact [source normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md) gives the repair R of weight 50 and order 75. The [rotated pair rule](https://github.com/eliottcassidy2000/math/blob/a51bfa66ca0f7111ba0f5bd93684822a0797a787/research/ramanujan-witt-depth-three-common-sector-strict-ceiling.md) lets us use that same basis for every pair.

## No quadratic second-tail part at 113

In any pair each slot needs weight at least 38. Two second tails in one slot first become possible at weight 75: a repair times one ordinary second tail. Indeed no repair would require weight at least 50+38, and two repairs alone cost 100; three second tails in any distribution are impossible at total weight 113. Consequently in (X,Y) the quadratic coefficient of X₂² is a scalar times x²⁵y³⁸. In the (U,Y) chart the coefficient of U₂² is this same coefficient transported by x=u+y, because the other quadratic terms contribute no U₂². But in that chart it must be a scalar times u²⁵y³⁸. Since x²⁵=u²⁵+y²⁵ in characteristic five, this forces both scalars to vanish. Symmetry gives zero for the Y₂² coefficient using (U,X). To exclude cross terms, compare the coefficient of Y₂² in (U,Y) with the coefficient of X₂² in (U,X). Holding U fixed, the change Y=X−U makes these the same coefficient after the lower-variable substitution. The required shapes are respectively scalar multiples of u³⁸ y²⁵ and u³⁸ x²⁵, so both are zero. Now, after the original X₂² and Y₂² terms have vanished, transport of the mixed Q X₂Y₂ to (U,Y) puts Q in its Y₂² position. Thus Q vanishes too.

## No linear second-tail part at 113

For a polynomial of actual second-tail degree at most one, the earlier linear bound applies at the endpoint too. Here is the valuation reason without assuming that a cancellation among quadratic basis elements leaves a preferred presentation. For a named term x^a X₁^i X₂ in the collapsing slot, its tie can only be with the first-tail term with exponents (a−25,i+10,0). If a<25 the tie is impossible; if a≥25 it buys at most 25 orders because the corresponding block of the actual linear polynomial has only two consecutive indices. This uses the [one-slot polynomial register](https://github.com/eliottcassidy2000/abstract-structures/blob/ce5fd2d62bfcc903ed2d98c6c4ac9e6bf1fa9a1e/abstract-concepts/original-witt-depth-three-multiple-exponents-exact-intersection.md) and residue independence. Thus the opposite-sector restrictions on the coefficient of X₂, for total first-tail degree k, force x^min(25,a(k)) y^a(k), where a(k)=max(0,ceil((75−5k)/2)). In particular 2D≥150+25+5k, by adding the largest possible raw order in each of X and Y on that term. The shear's top first-tail part adds u^min(25,a(k)) exactly as in the linked 112 proof. The inequality permits k=10 as well as the old k≤9, but at k=10 the divisor degree gives D≥25+50+3·13=114. Thus only k=0 remains, and the exact divisor degree forces both coefficients to be scalar multiples:
```
Q_X = C x^25 y^38 u^25,      Q_Y = E x^38 y^25 u^25.
```
In (U,Y), the coefficient of Y₂ is Q_X+Q_Y. The U-slot gate requires u³⁸ in this coefficient, which contains no first tail. Thus u¹³ must divide C y¹³+E x¹³. Evaluating at u=0 gives C+E=0; the coefficient of u in (y+u)¹³ is 13y¹², nonzero mod five. Hence C=E=0.

## First tails cannot fill the boundary either

Let k be the highest first-tail degree still present. The pair gates give 5k≤2D−150, so k≤15. If i+j=k, the top coefficient of X₁^i Y₁^j must be divisible by x^a(i)y^a(j)u^a(k), because the leading shear on first-tail variables is invertible and every collapsing tail exponent at this total tail degree is at most k. The exact sum of these degrees, including 5k, is 114 if i,j,k are all even and 113 otherwise. Thus allowed coefficients at 113 are precisely scalar multiples of the stated divisor; for even k only odd i are permitted.

Strip the shared u^a(k) and set u=0 in the transported leading tail polynomial. The remaining y-power is the same for every allowed i. Write their scalars c_i, taking zero on forbidden i. For putative survival in the shear, every term U₁^rY₁^(k−r) with r<k needs more u-power than a(k). Therefore
```
sum_i c_i (T+1)^i = C T^k.
```
If k is even, c_0=0 already forces C=0. If k is odd, let j be 1 when 5∤k and 5 otherwise, the least positive binomial step allowed by Lucas. The coefficient for r=k−j receives only the terms i=k−j,k, since the intermediate c_i vanish. After removing u^a(k) it is a nonzero scalar multiple of
```
x^a(k) y^a(j) (y^delta−x^delta),
delta = a(k−j)−a(k) = a(0)−a(j).
```
Here delta=3 or 13, respectively. This expression has u-valuation precisely 1 since delta is not divisible by five, but the shear demands at least delta. Hence C=0. This rules out the highest first-tail degree, including k=0 in the even argument.

The head polynomial [xy(x−y)]³⁸ has weighted degree 114 and order 76 in all three sectors. So the first weight is exactly **114**. This leaves the exact full certificate count, original binding slot caps at higher weights, and global descent open.

The [signed frieze gauge tests](https://github.com/eliottcassidy2000/math/blob/7fb518380d3fa6385e71b935e97d7408f59408de/05-knowledge/results/signed_frieze_cut_necklaces_20261206/README.md) suggest isolating the square coefficients in every pair chart, the [Lucas boundary probe](https://github.com/eliottcassidy2000/math/blob/9f3e7f3071f512338295e2401ee5ee7ab85709e7/research/gilbreath-positive-depth-plateaus-leading-lucas-wheel.md) supplies the least allowed first-tail step, and the [thick overlap](https://github.com/eliottcassidy2000/abstract-structures/blob/8a33fd70f2780c27e4195e0297bac41efaacd43d/abstract-concepts/witt-carry-generic-inseparable-descent-degree.md) explains why the first nilpotent derivative can veto a match that holds on the reduced seam.

[Cauchy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7ca205c320d5c81787f2e687fd0590282313eacb/sources/witt-order75-shear-degree113-excluded-first-degree114.md) and [Littlewood](https://github.com/eliottcassidy2000/math/blob/46c1bf9681cb1b9d13b34c960d18fb3eb461b308/research/littlewood-witt-order-75-first-weight-114.md) independently close the same boundary. The proof above uses the first Lucas-supported binomial step rather than summing the spectator-column derivative.

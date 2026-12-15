# Below half the line tariff, all optimum banks are integral hyperplane sums

Inputs: [the exact repeated line tariff](https://github.com/eliottcassidy2000/abstract-structures/blob/bb5dc60523cdaa7e5ec069d9ac44a67e0339c844/abstract-concepts/gilbreath-line-kernel-exact-all-loss-budget.md), [Weil's positive fractional plane representation and cap-three bound](https://github.com/eliottcassidy2000/math/blob/1cc5d80aba34dc0f4cbcae551886dd39c74776a8/research/gilbreath-line-bank-three-load-sharp-lower-half.md), [the no-repeat maximal-arc obstruction](https://github.com/eliottcassidy2000/math/blob/53b38aa95a61638a0075e0e0cdad82ebd481cca7/research/gilbreath-line-kernel-distinct-bank-maximal-arc-rigidity.md), and [load spreading on a rational normal curve](https://github.com/eliottcassidy2000/math/blob/41e4a7233c1078f81fbc0157b5b089f0513b094e/research/gilbreath-line-bank-three-load-rational-normal-curve.md). This is a classification for the universal hidden-line view bank, not a claim about which actual-prime selectors exist.

Let k≥3 be the vector dimension. Write [j]_q=(q^j−1)/(q−1). If the requirement is t witnesses per line, with **1≤t≤floor((q+1)/2)**, every optimum bank of t[k−1]_q reports is a **unique nonnegative integer sum of t projective hyperplanes**, with multiplicity. The same result holds after peeling the uniform full copies from any larger tariff whose residual t is in this range.

## The private point forces integer coefficients

The line-star equality at every omitted point implies that a hyperplane H containing an omitted point has total weight t[k−2]_q. Any other H has weight at least [k−1]_q. Set
```
alpha_H=(w(H)−t[k−2]_q)/q^(k−2).
```
These coefficients are nonnegative. Hyperplane point-pair incidence shows that w(x)=Σ_{H∋x} alpha_H and Σ alpha_H=t. In detail the through-x sum of w(H) is [k−2]_q Σ_x w(x)+q^(k−2)w(x), and the through-x baseline has [k−1]_q terms. The representation is unique because the square point-hyperplane incidence matrix times its transpose is q^(k−2)I+[k−2]_q J, invertible over Q.

Every positive coefficient is at least
```
([k−1]_q−t[k−2]_q)/q^(k−2)
= 1−(t−1)[k−2]_q/q^(k−2) > 1/2.
```
Thus there are strictly fewer than 2t, and in particular at most q, positive hyperplanes. Fix a positive H. Its intersections with all the other positive hyperplanes cannot cover H: even the crude union bound with at most q−1 proper hyperplanes is smaller than [k−1]_q. At a private point of H its coefficient is the integer weight of that point. Do this for each H. The reverse direction is immediate because every projective line meets every hyperplane.

There are therefore binom([k]_q+t−1,t) optima without availability restrictions. If some directions are unavailable, simply replace [k]_q in this count by the number of full hyperplanes avoiding all of them. If no such hyperplanes remain the original tariff is impossible. The minimum possible maximum load at the optimal tariff is min(t,k−1): any k−1 chosen hyperplanes intersect, even with repetitions, and distinct normals `(1,a,...,a^(k−1))` give the upper bound by polynomial root counting (or just use the trivial t-bound when t≤k−1). Thus Weil's lower-half cap-three result in four phases follows as a corollary of complete integral rigidity. This does not subsume his larger cap-three range, where the bank need not be integral.

## Sharp breakdown one witness later over every even q

Take even q and embed a projective plane in the dual space. In it use a hyperoval of q+2 normals, for example the conic plus its nucleus in characteristic two. Put coefficient 1/2 on those hyperplanes. An original point annihilates either the whole dual plane or a line in it, so its total weight is an integer: the line meets a hyperoval in zero or two points. On any original line the weight of a dual normal's hyperplane indicator sums to at least one, so the total is at least (q+2)/2 per line. The total weight attains that tariff, but the unique decomposition is fractional. Thus the guaranteed-integral range cannot be extended from floor((q+1)/2)=q/2 to q/2+1 in any even field. For q=2 this already explains the first genuinely non-plane multiset under the binary affine-coset classification.

In three phases the hyperoval bank is distinct, but in four or more phases the annihilator of its dual plane is nonempty and has load (q+2)/2. Hence a fractional decomposition is not automatically a low-load one. The next question is which fractional decompositions improve maximum load above the integral range, or which of their directions a physical selector can implement; neither is implied by the tariff.

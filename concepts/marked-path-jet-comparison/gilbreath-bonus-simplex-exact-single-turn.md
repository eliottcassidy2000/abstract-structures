# Exact single-turn law for bonus-simplex coexistence

This extends [Gauss's logarithmic-dimension staircase](https://github.com/eliottcassidy2000/math/blob/e3fd249376b7ced18cb232d0e5ed6cca9b7b9b73/research/gauss-gilbreath-bonus-simplex-log-dimension-lattice.md) to an exact search rule at every width and dimension, not just in the logarithmic scaling window.

Write T(n)=binomial(n+d,d), M=T(L), b=floor(L/2). When the singleton bonus is free, the value of the bonus at which the split v ties full concentration is
    C(v)=[T(L−v)T(v)−M]/[M−T(L−v)],   1≤v≤b.
At the transition the last positive splits maximize C. For d≥2 and L≥8, C strictly increases up to its maximum (possibly attained at two adjacent sites), and strictly decreases after the maximum wherever those sites exist. The exact winner requires only O(log L) sign tests, with no real-number asymptotics or scan. At d=1, C(v)=L−v so v=1 wins; for 2≤L≤7 compare the at most three sites directly. At L≤1 there is no positive split in the designated half.

## Adjacent comparator

For 2≤v≤b put z=L−v and
    F(v)=(z+d+1)T(z)/M−(v+d)/T(v)−(L−2v+1).
Then sign(C(v−1)−C(v))=sign F(v), including equality. Indeed, writing P=T(z)T(v), r=T(z)/M, the move to v−1 multiplies P by 1−d(L−2v+1)/[(v+d)(z+1)] and increases r by dr/(z+1). Cross-multiplying C=(P/M−1)/(1−r) and canceling the positive common factors gives the stated formula. Multiply F by M T(v) for an integer comparator.

## Why the signs turn only once

Extend the expression to v=1, where F(1)=0. Directly
    F(2)=d[2/(d+1)−(L−1)/(L+d)]<0  for d≥2, L≥8.
Let Δ be the forward difference in v. The positive terms in the second differences of the first two expressions of F are
    U(v)=(d+1) binomial(z+d−1,d−1)/M,
    V(v)=(d−1)d · (v+d)/[T(v)(v+d)(v+d+1)],
so Δ²F=U−V. Their ratio increases strictly, because
    (U(v+1)/V(v+1))/(U(v)/V(v))
      = z(v+d+2)/[(z+d−1)(v+1)] > 1
through all indices used on the half-width interval (z≥v). Thus Δ²F can change sign only from negative to positive. The consecutive slopes ΔF start negative and can eventually become positive only once. In turn F starts at 0, becomes negative, then can rise through 0 only once. Hence on v≥2 the predicate F(v)≥0 is monotone; a zero can occur only at the first true index. If first true is k, take v=k−1 (and also k if F(k)=0); if there is none take v=b. This proves the claimed single turn and binary search.

## Finite correction and audit

For v=b−j with bounded j, write ε=L mod 2 and η=L·2^(−d). In the range d=log₂L+O(1), the exact comparison favors moving farther when
    η [1+(d+1)(d/2+ε+2j+2)/L+O(d⁴/L²)] > 4j+2(1+ε),
up to the superpolynomially small contribution of (v+d)/T(v). This follows by expanding the d-factor ratio T(z)/T(L) and the remaining linear multiplier. It makes the downward shift of each nominal parity boundary explicit at relative scale d²/L. For finite examples, (L,d)=(2048,10) picks v=1023 rather than 1024, whereas (2049,10) picks the centered v=1024. At (100,2) the winner is 37, illustrating that exact balance is not silently assumed.

Checked 237,630 adjacent comparisons by direct integer cross-products, over 5,370 width-and-dimension pairs (2≤L≤180, 1≤d≤30). The formula, tie sign, and single-crossing polarity agreed throughout the declared ranges.

## Archive lenses

- [May's lonely-runner incidence atlas](https://github.com/eliottcassidy2000/math/blob/ca2de10f0d52a2286716b0fa9c59647fad4927f1/07-reflections/lrc-lens-atlas-s430.md): identify the decisive detector rather than enumerating candidate configurations.
- [September's weighted tournament cubic bound](https://github.com/eliottcassidy2000/math/blob/3b7d443834420639600fd84d6fdcae2098dcbea3/05-knowledge/results/continuing15_20260909_universal_cubic_bound.md): a signed global comparison becomes tractable after changing representation; here the ratio of two positive curvature terms replaces comparisons among whole scores.
- [November's marked Petersen star](https://github.com/eliottcassidy2000/math/blob/667569b9f102a0486d714e57f9ba48a817c2013b/05-knowledge/results/chanpak_petersen_star_aliquot_gap_20261130/README.md): keeping a smaller marked register can be decisive without identifying it with the full structure. This adjacent comparator decides a finite simplex objective, not an infinite prime-gap statement.

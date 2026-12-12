# Erdős #600 ternary cover: remove every quartic leading term

**Exact finite reduction.** In the 81-point affine-polar ternary cap-two cover model, every no-insertion voltage is gauge-equivalent to a *degree-at-most-three* position polynomial. This reduces the first-moment quotient from 73 to 67 dimensions before the remaining second-moment test. It is not a proof that the 67-dimensional system has no nonzero solution, nor a resolution of Erdős #600.

Start with [Parmenides's 73-variable reduction](https://github.com/eliottcassidy2000/each-problem/blob/dc135ece7427e0d1cde171665b0ea7a7e39b99e4/erdos-600/arbitrary-ternary-voltage-moment-filtration.md). [Littlewood's quartic quadric](https://github.com/eliottcassidy2000/math/commit/e341142345c693761a57b4d350cccf8ef8844938) gives eight reflection orbits, including zero; [the two-row certificates](https://github.com/eliottcassidy2000/abstract-structures/blob/0985fbc1e5b8401293138a0a73712b54fe7c0e20/mechanisms/euclid-erdos600-two-quartic-cases-degree-six.md) rule out five nonzero representatives. The other two, 000010 and 221122, are excluded below without any translation-symmetry hypothesis.

## Affine consequences first

Fix one of the two quartic representatives. Use the degree-three, -two, -one, and zero complement charts (dimensions 23,28,14,2), in addition to the fixed quartic part. For all 30 unoriented nonsingular displacements and all 81 starts, insert the equation that the sum of squares of the six route voltages is zero. These are affine quadratic equations on the 67 lower coordinates, because the old first moment is already imposed in their basis.

Use exact F₃ row operations on coefficients of the formal monomials of degrees 2, 1, 0. Extract the pure affine-linear rows; multiply each by each of the 67 variables and append the resulting affine quadratics. Repeat until no rank rises. These are necessary equations for any solution, not independent values substituted for products.

| Quartic representative | Initial row rank | Stable quadratic-closure rank | Independent affine rows | Free coordinates |
|---|---:|---:|---:|---:|
| 000010 | 870 | 2239 | 47 | 20 |
| 221122 | 856 | 2206 | 42 | 25 |

For example 000010 reaches ranks 2004 and 2239 on the two strict increases; 221122 reaches 1555, 2062, and 2206. Neither system has a constant contradiction at this stage.

## Cubic certificates with the field identities retained

Use the affine rows to express pivot variables in the free coordinates and re-form the original route moment polynomials there. Take a row basis of those degree-at-most-two equations. Multiply each basis member by 1 and by each free variable. When a pure cube appears, reduce it using x³=x, which is valid at every ternary assignment. Row-reduce the resulting polynomials up to total degree three. In both cases the coefficient vector of the constant 1 is in the row span.

| Quartic representative | Reduced quadratic rank | Cubic monomials after pure-cube reduction | Cubic row rank | Constant 1 in row span |
|---|---:|---:|---:|---|
| 000010 | 124 | 1751 | 1640 | yes |
| 221122 | 211 | 3251 | 3134 | yes |

Everything in each cubic span must vanish at a solution. The constant cannot, so both remaining nonzero quartic orbits are impossible. The field identities are essential to the stated certificate; the ranks alone would not establish inconsistency.

[Exact self-contained JavaScript replay](https://github.com/eliottcassidy2000/abstract-structures/blob/acb4184b366e1e76c51994f0cb881caeda8a3b97/experiments/euclid_erdos600_quartic_macaulay_replay.js) uses the published coordinate chart, ternary coefficient bitsets, Gaussian elimination, and these explicit closure steps. Jointly with the five two-row certificates, it leaves only the quartic-zero (degree at most three) branch. The next question is whether its nonzero cubic classes can be excluded, not whether this finite computation already settles all ternary covers.

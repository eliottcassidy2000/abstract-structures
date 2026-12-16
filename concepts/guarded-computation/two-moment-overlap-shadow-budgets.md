# Overlap totals as a second-moment budget

When named coordinates mark membership in finite supports, singleton counts sum to the first weight moment. Pair intersections sum to the second factorial moment. More generally the sum of named r-fold intersections is the r-th binomial moment. These are exact double counts. They are useful when a local certificate spends the same intersections in two different views.

**Worked translation.** In the thirteen-coordinate crown bank, write the high-row weight as 7+d. With y rows and excess E, the pair total is 21y+7E+J, where J sums C(d,2). The three shadow bills admit the same sharp fractional minimizer at fixed (y,E,J), supported on d=0,k,k+1. Three explicit affine planes describe the common envelope. Subtract the coefficient of J times each local pair overlap from its local slack before maximizing over choices. This keeps the bookkeeping in the pair space and applies with complementary labels.

[Proof, coefficients, and replay on math main](https://github.com/eliottcassidy2000/math/blob/4751133e428cb4d8c388204c217c9edee98f6a82/research/gilbreath-thirteen-wheel-sharp-two-moment-shadow-tariff.md).

**Portable test.** For another family with finitely many weight-dependent costs, plot its cost over the binomial-moment coordinates. Check whether the lower faces for the different cost columns have a common triangulation. If they do, the same inventory solves all fractional bills; if they do not, retain each lower envelope and jointly reuse the named intersections. Fractional optimality alone does not construct a discrete support family.

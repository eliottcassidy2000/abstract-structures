# Descend the constraint space without truncating the coordinates

**Object.** Weighted polynomial witness spaces in the rational abc Witt-coordinate recurrence.

**Move.** Use the same field-extension basis for every support restriction, linear preimage and intersection. The polynomial has only finitely many nonzero coefficient components in this basis, so arbitrary intersections work componentwise. Products of subspaces then extend by bilinearity. A nonzero homogeneous witness at a fixed degree has a nonzero component at that degree over the base field.

**What does not transfer.** This is descent of scalars, not deletion of Witt digits. The addition carry stays in the universal polynomials over the prime field. Nor does a characteristic-p coefficient projection give an across-prime comparison. The source's Frobenius-named substitution fixes coefficients and rescales head exponents, which is distinct from the coefficient action.

**When to use it.** Try it whenever all wing tests are defined over the same smaller field and witness conditions are linear once the degree or support parameters are fixed. It does not address nonlinear constraints on the witness or an arbitrary infinite product of ambient coefficient spaces.

**Controls.** [Marked transport](../marked-transport/), [frozen constraints](../frozen-constraint-transport/), [quotient versus physical lift](../quotient-clique-cover-vs-physical-lift/).

[Source map and proof](https://github.com/eliottcassidy2000/math/blob/41f2c469e4e2c84a4bf93a5b865022068e01af2f/research/absolute_shtuka_abc_certificate_prime_field_descent_20261215.md).

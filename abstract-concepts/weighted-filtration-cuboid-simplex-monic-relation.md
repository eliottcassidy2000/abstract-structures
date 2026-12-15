# Cuboid–simplex generators for a monic relation

[Original Lean crosswalk and sharp degree proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/367e2c8a71719721d4e9bb67313c09473cf8f68b/sources/fermat-project11-weighted-filtration-sharp-monic-degree.md).

- Carrier: a filtered polynomial quotient with marked variables x_v and named generators z_i. Pure powers x_v^a_v and z_i share weight g.
- Operation: reduce any mixed product of s+1 weight-g factors strictly downward. After collecting powers, each survivor has a cuboid remainder β_v<a_v and a simplex exponent pattern |α|≤s.
- Exact read budget: (∏ a_v) binom(s+r,r) generators. Multiplication by the auxiliary variable on this same list gives a monic determinant of no larger degree. The list need not be a basis.
- Sharpness / lost assumptions: distinct rational addresses on a box times an integer simplex attain the degree, with falling-factorial vanishing for the simplex. Coefficient height, freeness, and descent across primes need separate evidence. In project 11 the final return to the original support is another lemma and has not been priced here.

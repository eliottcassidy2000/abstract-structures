# Optimal planar registrations compose as a cosine algebra

The [shape and attainability theorem](https://github.com/eliottcassidy2000/math/blob/6ca1b5d41d683ea79c419f899c56f96cbbc31f04/05-knowledge/results/random_two_path_registration_sharp_planar_retention.md#every-tilted-rectangle-is-attainable-at-leading-order) and [arc-length rigidity](./planar-registration-mass-stability.md) give one joint measure for each rectangle parameter t in [0,1], all at the same leading planar optimum. These measures admit an explicit transport algebra.

Write F(z)=distance(z,2Z), the triangular wave folding a circle of circumference two onto [0,1]. For fixed x and t, the two boundary points over x, counted with multiplicity, are y=F(x+t) and y=F(x−t). Consequently normalized boundary mass is uniform dx followed by the conditional operator

    K_t f(x) = (f(F(x+t)) + f(F(x−t)))/2.

This holds including t=0, the identity, and t=1, the reflection x↦1−x. To multiply transports, extend f to the even 2-periodic function f∘F. Then K_t is the average of opposite shifts, so

    K_t K_u = (K_{F(t+u)} + K_{F(t−u)})/2.

Thus gluing two individually attainable extremal registrations with the common shore matched by its uniform coordinate produces a *mixture*, generally outside the single-rectangle family. This is a statement about composition of the limiting conditional kernels; weak convergence of two arbitrary finite registrations does not by itself imply convergence of their finite composition.

The cosine functions cos(jπx) are eigenvectors with multipliers cos(jπt), giving a spectral reading of the old arrangement parameter. E.g. the mixed read E[cos(πX)cos(πY)] is cos(πt)/2. This is different from the squared-displacement read but decodes the same t. A still simpler bit pair suffices:

    P((X−1/2)(Y−1/2)<0) = t.

More generally the chance of disagreement when both shores use cut s is min(t,2s,2−2s). For s≤1/2, count horizontal lengths on the four sides in the lower-left s×s square. The two rising sides contribute 2(s−t)_+, the falling side through (0,t) contributes (2s−t)_+−2(s−t)_+, and the opposite falling side contributes zero. Boundary mass there is (2s−t)_+/2. Uniform marginals give the disagreement formula; reflect both shores for s≥1/2. For an empirical near-optimal survivor, the same threshold reads converge because the limiting coordinate marginals are uniform, hence those cut boundaries carry zero mass. The median comparison recovers t linearly, including near the degenerate endpoints.

There is a real distinction between one-step and repeated gluing. For irrational t, every nonconstant cosine multiplier has magnitude below one, so the iterates of K_t converge strongly in L² to the uniform average, by the cosine basis and dominated convergence. There is no uniform spectral gap (multipliers get arbitrarily close to one). For rational t=a/b in lowest terms the nondecaying modes are exactly j divisible by b, with multiplier (−1)^(ja/b); the even iterates keep those modes. Thus a family with identical leading counts and marginals at step one can either lose all nonconstant information on repeated gluing or retain a whole rational clock.

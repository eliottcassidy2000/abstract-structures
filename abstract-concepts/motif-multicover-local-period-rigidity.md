# A near-exact multicover is periodic away from a sparse defect set

Extend [the cyclotomic multicover modulus and inverse bound](https://github.com/eliottcassidy2000/math/commit/d617b48baa993f8b45193dbe522bb772754d4013). Suppose the motif polynomial B=D E has all its unit-circle zeros in the squarefree cyclotomic part D. Let L be the lcm of the orders, so D divides z^L−1. Let a be any nonnegative integer periodic cover of multiplicity m, and let r=B*a−m be the nonnegative integer slack. If its mean is ε, then the fraction of sites at which a_i differs from a_(i−L) is at most

    ||(z^L−1)/D||_1 · ||1/E||_1 · ε.

Here the first norm sums absolute polynomial coefficients and the second sums the absolutely summable Laurent coefficients on the unit circle. The coefficient bound is independent of m and of the period of the cover.

Indeed put H=(z^L−1)/D. The constant target cancels on applying H/E, since H(1)=0 (D has no root at 1). Convolution therefore gives the identity

    (z^L−1)*a = (H/E)*r.

Periodizing the absolutely summable coefficients does not increase their l1 norm. The mean absolute magnitude of the difference is at most the displayed constant times ε. Each nonzero magnitude is at least one by integrality, proving the claimed sparsity. In particular conditioning on a long run of sites with no such defects gives a literal period-L local block, rather than just a small average metric change. The theorem does not say that globally rounding all such runs to one phase is safe. Different components can carry different local phases, and splice points must still be paid.

For forbidden multiplicities the same argument gives a direct gap: any sufficiently long defect-free stretch would contain a whole repeated period and its motif margin. If that stretch also has zero slack throughout those tests, its repeated period is an exact cover, a contradiction. By counting slack sites and period-defect sites, every interval of length L+diam(S)+1 must then meet one of the two bad sets, yielding a strictly positive lower bound for mean slack with a constant independent of m on forbidden residues. This is a local stability statement in the stencil model, not about prime contacts.

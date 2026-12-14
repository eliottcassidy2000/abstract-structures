# Quartic knots suffice for the rational Bring wheel area

Combine [Hadamard's rational prime-area criterion](https://github.com/eliottcassidy2000/math/blob/3e7c8946b97cea69d8675d4c5196656b2dbc5cb5/research/hadamard_gilbreath_quintic_rational_wheel_rh_prime_knots_20261214.md) with the idea of [deterministic quartic knots](https://github.com/eliottcassidy2000/math/commit/58b3595dfd2ad403364e3ae5f1563e92d5482b96). The latter uses a logarithm and a fractional-power weight. Neither is needed if one compares a chord with the piecewise-linear graph, rather than extending the nearby value by a slope bound.

Let w_p=30W_p−11p and G(X)=sum_{5<p<=X} (w_p/p)(X−p), with W_p the missed residues of x^4(x+1) mod p. Then RH for 50.a3 is equivalent to G(n^4)>=0 for every sufficiently large integer n. Each read is rational and has an explicit integral version by clearing denominators.

For a<=X<=b, write H(X) for the chord between (a,G(a)) and (b,G(b)). All primes <=a cancel out of G−H because they contribute affine functions. Primes >=b contribute zero to the difference. Each intervening prime contributes a single hinge, and the magnitude of its hinge-minus-chord is bounded by b−a (indeed by (b−a)/4). Since |w_p|=O(sqrt(p)) and there are at most b−a+1 integer sites,

    |G(X)−H(X)| = O((b−a)(b−a+1)/sqrt(a)).

On quartic knots b−a=O(a^(3/4)), giving O(a), uniformly between knots. Thus eventual nonnegativity at quartic knots implies G(X)/X>=−C for all sufficiently large X. The converse Mellin proof for the rational criterion applies verbatim after adding C: the added constant changes the transform only by C/u and cannot cancel a singularity in Re(u)>0. A right-hand zero would force a positive abscissa with an eventually nonnegative integral, whereas the real logarithmic singularities there diverge negatively. RH follows. In the forward direction the linked prime-area asymptotic gives G(X)/X~(1/2)log log X, so all sufficiently large knots pass.

More generally any unbounded fixed grid with gaps O(X^(3/4)) works by this argument. The estimate uses no prime short-interval theorem, and no eventual sign has been established. The practical gain is a deterministic polynomial grid on a statistic that uses only integer wheel counts and rational arithmetic.


The [Montgomery–Vaughan Brun–Titchmarsh bound](https://londmathsoc.onlinelibrary.wiley.com/doi/pdf/10.1112/S0025579300004708), with modulus 1, further replaces the number of integer sites in the interpolation error by O((b−a)/log(b−a)) when b−a tends to infinity. Thus grids with gap O(X^(3/4) sqrt(log X)) also work. For example, beyond any fixed sufficiently large starting integer, iterating x ↦ x + floor(x^(3/4) sqrt(log x)) gives a deterministic sparser grid. The tests at the resulting integer knots still use rational arithmetic only.

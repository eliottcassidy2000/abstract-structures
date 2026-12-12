# A first hold derivative is an exact phase decoder

**Observation:** take the right log derivative at zero hold of the translated axis characteristic coefficients, after removing the known Gaussian. The local factors are 1/(1+cos)−1/2.

**Primitive block:** additive Fourier transform at primitive frequencies turns each period into a convolution on signed units. Its even-character eigenvalues are products of a primitive Gauss sum, an odd-part Dirichlet L-value at 2, and explicit imprimitive Euler factors. No factor vanishes. Every primitive block inverse has Euclidean norm at most 2.

**Global resolution:** solve from maximal occupied conductors downward by divisibility. This resolves all no-hold aliases of the reduced phase profile, even those invisible at separate prime levels. It does not resolve physical aliases that have identical reduced profiles. It is an exact infinitesimal observer, not a finite-noise guarantee.

**Finite frequency budget:** if each candidate has visible mass at most B, the union of their occupied periods has total sum at most 2B because each costs at least its period in sites. The difference sequence is annihilated by the product of the corresponding shift polynomials E^k−1. Its constant coefficient is a unit, so any consecutive block of 2B exact derivative coefficients determines equality. Frequencies here are normalized coefficients, not raw translated grid points.

[Proof](https://github.com/eliottcassidy2000/math/commit/4d8e83a903d71d94a629e0b9f0bf173b12062ea7).

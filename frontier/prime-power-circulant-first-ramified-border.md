# Prime-power circulant torsion at the first ramified boundary

Let p be odd, n=p^a, and f the circulant Laplacian polynomial on n sites. Write Y=X-1 and suppose g(Y)=f(1+Y)/Y has Eisenstein Weierstrass polynomial P of degree e=p-1: g is a power-series unit times P, P is monic, all lower coefficients are in p Z_p, and its constant coefficient is not in p² Z_p. Let O=Z_p[Y]/P(Y), alpha=Y mod P, and write

    v = v_alpha(Phi_p(1+alpha)).

For positive connected graph weights v is finite, and v>=e. The p-primary critical group is O/(alpha^t), where t=v+(a-1)e. Equivalently, if v=ke+j with 0<=j<e, it has j factors of order p^(k+a) and e-j factors of order p^(k+a-1). This closes the first ramified boundary of the degree-less-than-e argument. It does not handle arbitrary non-Eisenstein polynomials or degree greater than e.

## Proof

Multiplication by X-1 identifies the augmentation ideal in Z_p[X]/(X^n-1) with Z_p[X]/((X^n-1)/(X-1)). The graph critical group is the quotient by g and this cyclotomic product. Completing at (p,Y) does not lose any p-primary factors since the product modulo p is Y^(n-1). The unit in the Weierstrass factorization can be discarded. Eisenstein makes O a DVR with uniformizer alpha and v_alpha(p)=e.

The first factor of the product is Phi_p(1+alpha), with valuation at least e. Put z=(1+alpha)^p-1. Its valuation is v+1>e. At each later level the factor is ((1+z)^p-1)/z. Its constant term is p, every middle term is divisible by pz, and its last term has valuation (p-1)v_alpha(z)>e. Thus it equals p times a unit. Replace z by (1+z)^p-1 to repeat. The last formula for the cyclic factors follows by taking successive p-power layers of the DVR quotient.

## Every finite depth at this boundary

For a>=2 choose g(Y)=Phi_p(1+Y)+p^k Y^j with k>=1 and 0<=j<e. This is Eisenstein for odd p, and v=ke+j, exactly. The signed Laplacian f(X)=(X-1)g(X-1) has degree p<n and zero augmentation. To obtain a graph, add C(n-1-X-...-X^(n-1)) for a sufficiently large multiple C of p^(t+1). All nonconstant coefficients become strictly negative. The reduced Laplacian is unchanged modulo p^(t+1), and its original determinant has valuation t; all determinantal-divisor valuations are at most t, so they are unchanged. Moreover the added divided Laplacian is divisible by p^(t+1) as a polynomial, preserving the Eisenstein Weierstrass condition (its mod-p order and its constant coefficient modulo p²).

At n=9 take k=j=1. The graph weights (33,24,26,27,27,27,27,27) come from C=27. The reduced determinant has valuation 5 and the least valuation among the 7x7 minors is 2. Together with mod-3 nullity 2 these directly confirm Z/27 x Z/9.

## Archive joins

- [Two-stride Rule 90 Smith law](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/chan_pak_rule90_two_stride_integer_smith_and_clock_8_9_20261214.md) gives a spectrum whose nonunit factors are all equal. Here the first ramified layer can split that single height in two.
- [Two-flat Smith erasures](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/weil-parity-cut-two-flat-omissions-and-downset-smith-law.md) detect a translated configuration through an extra Smith layer that simple dimension counts do not see. Here v is the extra depth invisible to mod-p rank.
- [Gilbreath signed first holes](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/erdos-gilbreath-signed-slope-first-holes-ferrers-toggle.md) distinguish admissible formal coefficients from genuinely realizable ones. Here all prescribed depths actually lift to positive integer graph weights by a perturbation invisible to the minors.

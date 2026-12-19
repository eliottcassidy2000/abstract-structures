# Keeping both cyclic corner lattices doubles the nonunit factors

Continue the [equal separate Smith lists](https://github.com/eliottcassidy2000/abstract-structures/blob/f78e9337c0807ea777a7bf868de484f538182e3a/research/riemann-cyclic-interval-tournament-two-clocks-same-smith.md) for the cyclic interval tournament. If L and L' are the two corner lattices, then L+L'=Z^n, the ambient quotient of their intersection is (Z/m)^2, and the ordinary ambient Gram restricted to their intersection has integral Smith list (1^(n−2),m²,m²).

In any regular tournament the rank-one identity implies L+L'=L+Z·1: one inclusion follows termwise, and the other follows from A^T e=1−e−Ae. The marked minimal polynomial gives order m for 1 modulo L. The corner comparison gave equal covolumes of L and L', so their indices in the sum are m. In the cyclic family L has ambient index m, hence the sum is the whole Z^n. To see that the individual ambient quotients are cyclic, use the local congruence description below. The map to the product of the two ambient quotients is now surjective, with kernel L∩L'.

Let p|m, t=v_p(m), and work over an unramified extension of Z_p lifting the n-th roots (the Fourier transform is unimodular because p does not divide n). A forward walk polynomial gives v_1≡v_y modulo p^t at the unique collision: its values at k and lambda(y) agree to that depth. The eigenvalue difference has valuation exactly t since its product with the other differences is f(k), with all others units. This single congruence already has index p^t, so describes all of L after extension. The backward lattice instead imposes v_1≡v_(y^(-1)) modulo p^t. These constraints also show that each local ambient quotient is cyclic. Both hold on the intersection.

Up to the scalar unit 1/n, which does not affect local factors, the ambient pairing is inverse-label pairing. Inside the triple of slots (1,y,y^(-1)), take generators (1,1,1), (0,p^t,0), (0,0,p^t). Their Gram block is
```
3     p^t      p^t
p^t   0        p^(2t)
p^t   p^(2t)   0
```
because the last two slots pair with each other. Here p≠3: if 3|n the lifting argument already rules out 3|m; otherwise one of k,k+1 is divisible by 3 and the numerator of m is a unit. Pivoting on 3 leaves p^(2t) times a unimodular two-by-two block (its determinant is −1/3). All other slots pair unimodularly. The extension does not change valuations, which gives exactly two factors of order 2t at p. At primes not dividing m all factors are units.

At order five both separate lists end in one factor 121, while the common-lattice Gram ends in two factors 121. Equality of separate spectra therefore does not encode the joint constraint.

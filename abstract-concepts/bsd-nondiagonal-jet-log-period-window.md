# The ordinary jet period for a nondiagonal source: sharp logarithmic window

The [arbitrary staircase calculation](https://github.com/eliottcassidy2000/math/blob/9cd6a6a51559ae148ea44a4a777d91cdcb2aae06/research/weil-bsd-ordinary-jet-exact-arbitrary-staircase-period.md) needs a coordinate-diagonal lattice. Here the lattice need not be diagonal, even after naming the jet coordinate. This concerns the ordinary scalar model; it does not identify the manuscript's mixed-family maps or its reduced endpoint.

Let A=1+g/p^a act on Q_p[g]/(g^t), t≥2, a≥1. Fix any full Z_p-lattice Λ. Write B=log A (the finite nilpotent polynomial), and let h be the least nonnegative exponent with p^h BΛ⊆Λ. Let p^e be the least return time for A^m Λ, and put w=floor(log_p(t−1)). Then
```
max(0,h−w) ≤ e ≤ h+1,
e = h when t≤p.
```
Both sides of the first bound are sharp at every t>p. If t≤2p, there is also a one-matrix test for crossing h: set X=p^h B on Λ. Then e=h+1 iff X^p is nonzero on Λ/pΛ.

**Proof.** The exp and log identities are finite because the relevant matrices are nilpotent. The integral matrix pX has integral exponential, since v_p(i!)≤i−1. This exponential has determinant one, so it gives lattice equality, not only inclusion. The return times are a subgroup of Z and contain p^(h+1), giving the p-power form of the least return. Conversely, if A^(p^e) preserves Λ, write Y=A^(p^e)−I in its integral Λ-basis. Multiplication by p^w clears all denominators of log(I+Y), giving h≤w+e. At t≤p all log and exp denominators are units, so e=h.

For t≤2p, after clearing one factor p from exp X, its residue is X^p times a polynomial in X with invertible constant term p/(p!). Indeed only terms of degrees p through t−1 can contribute, and they all have denominator valuation exactly one. That polynomial is invertible modulo p by nilpotence. Therefore exp X fails on Λ exactly when X^p is nonzero on Λ/pΛ.

**Sharpness, with two different named frames.** For V=g/p^a, use the cyclic frame (1,V,...,V^(t−1)). A is integral already and the 1/i logarithm denominators give h=w by reading its first column. In the cyclic frame (1,B·1,...,B^(t−1)·1), instead B is integral (h=0) but exp B has coefficient 1/p! at the p-th independent coordinate when t>p, forcing e=1. These bases are rationally related; a common scalar rescaling places either lattice inside the standard jet lattice without changing its clock. No diagonal assumption about the actual source is used in the bounds. One can determine h from the smallest entry valuation of B in any source basis and then find e by testing only the stated short window. Exact test against binomial powers on 2,100 sheared-and-scaled coordinate lattices, p=2,3,5,7, t=2..8.

## Three archive draws

- [Nilpotent torus-knot representation check](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/05-knowledge/results/session171_knots_information_20261103/knots/check.py): a power-coordinate normal form works in its nilpotent group but fails in S₃. In the jet case nilpotence makes log and exp finite, but integrality still requires the separate modular test.
- [20q aliquot and balanced log-zeta](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/05-knowledge/results/aliquot_20q_balanced_log_zeta_20261209.md): logarithmic normalization and the exact 2-adic branch are separate observations. Here the log already linearizes the rational action, but the named lattice can command either a shorter or longer clock.
- [Project11 Witt long-jet branch](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/project11_long_jet_first_product_collision_two_repairs_prime19.md): an integral ghost recurrence and rational logarithmic coefficients coexist, with a genuine prime-specific exception. Here the first factorial divisible by p creates an obstruction witnessed by just X^p at shallow width; no identification with the Witt construction is asserted.

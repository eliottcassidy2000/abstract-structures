# Sextic Pascal wheel: two elliptic traces, one real torsor obstruction

Start with [the marked quintic quotients](quintic-wheel-marked-elliptic-isogeny.md) and [the sextic proof](https://github.com/eliottcassidy2000/math/blob/4530a6bd4eaaaf4c647e5afe66e0c2f343e80b99/research/fermat_sextic_pascal_triple_two_elliptic_traces_real_torsor_20261214.md).

- **Carrier:** ordered triples of reciprocal roots of x^5(x+1)−t up to common scaling. The compactified plane model is h_4(u,v,w)=0, with h_4 the complete homogeneous quartic.
- **Marked quotient:** swapping two roots and rotating the three roots give distinct genus-one quotients. The Jacobians are E_2: y²=x³+3x+1 and E_3: y²=x³−1275x−17450. The curve's Jacobian is isogenous to E_2² × E_3. For p>5 its trace is 2a(E_2)+a(E_3).
- **Decoder:** the ordinary triple count reads the sum; the transposition-twisted count reads −a(E_3), after branch correction. The first count alone forgets the two marks.
- **Failure at infinity:** the rotation quotient has no real point, although it has the trace of its elliptic Jacobian over the finite good fields. The swap quotient has a rational point. Trace equivalence at finite places is not a global real-place comparison.

## Exact obstruction at 2

[The rotation torsor also fails over Q₂](https://github.com/eliottcassidy2000/math/blob/9803f6332643a214576b817177c85759a9d2a929/research/gilbreath_sextic_rotation_torsor_exact_local_obstructions_20261214.md): both quartic charts are identically 5 modulo 8 on integral arguments. Its Jacobian is a split Tate curve, so its class embeds naturally into the Galois character group. The class is the unramified quadratic character, not a ramified one. Over a finite extension of Q₂ it splits exactly when the residue degree is even, regardless of ramification. All other finite places are soluble. The global period and index are both two, with an explicit point at infinity over Q(√−3).

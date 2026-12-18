# The four two-prime Paley clocks have strictly ordered switching norms

Take distinct primes 3≤p<q with p,q≡3 mod 4. In the [four-clock theorem](https://github.com/eliottcassidy2000/math/blob/0c40a710e2467affc7b2cec094c227e6b497cd7c/research/mixed-paley-two-prime-tournament-clocks-four-types.md), two clocks are lexicographic and two use minority perfect matchings. Write L_p,M_p for the clocks with p vertices per block and L_q,M_q for the exchanges. Let K have entry +1 in the arc direction, −1 in reverse and zero on the diagonal.

**Strict order.** The operator norms satisfy
`||K(M_p)|| < ||K(L_p)|| < ||K(M_q)|| < ||K(L_q)||`.
Hence the four are distinct even under vertex relabeling *and* tournament switching (arc reversal across any vertex cut). This strengthens ordinary isomorphism separation; both the conclusion and the minimizer are only about these four clocks.

**Spectrum.** Write S_r for the Paley skew matrix, J_r for the ones matrix. Its square is J_r−rI, by quadratic-character orthogonality; equivalently each pair has the same row correlation −1. The character identity follows by completing the square in Σ χ(x(x−1)) and counting two factors with prescribed nonzero product. Thus S_r has eigenvalues 0 on constants and ±i√r on the orthogonal subspace, equally often. On the p-by-q tensor product the two matrices are
```
K(L_p) = S_p⊗I + J_p⊗S_q
K(M_p) = S_p⊗I + (2I−J_p)⊗S_q.
```
The mixed signs follow because equal inner labels follow the outer tournament and unequal labels reverse it. Splitting each factor into constants and zero-sum vectors gives absolute frequencies 0, √p, (p−2)√q and |±√p±2√q| for M_p. Its norm is max((p−2)√q,√p+2√q); L_p has norm p√q. For p=3 the mixed norm is √3+2√q<3√q, and for p≥7 it is (p−2)√q<p√q. Likewise M_q has norm (q−2)√p since (q−4)^2 p>q. The cross inequality p√q<(q−2)√p follows from (q−2)^2−pq=q(q−p−4)+4>0, as q−p is a positive multiple of four. Switching conjugates K by a diagonal ±1 matrix, so these inequalities survive switching.

**Integer check.** For M_p,
`tr K⁴=q(p−1)p²+24p(p−1)q(q−1)+(q−1)q²((p−2)⁴+16(p−1))`.
For L_p omit the middle term and replace the last parenthesis by p⁴. This follows by expanding the commuting summands. Direct integer matrix multiplication checked all four formulas at (3,7), (3,11), (7,11), (7,19). At 21 the fourth traces in norm order are 15876, 23940, 19908, 44100. In particular, the fourth moment does not rank the two middle operator norms in the same order; it averages multiplicities.

**Archive comparisons.** The [June tiling gauge theorem](https://github.com/eliottcassidy2000/math/blob/041002b7592c75a82eed51fac0e345edf0238c43/01-canon/theorems/THM-474-tilings-are-switching-classes.md) transports the separation to different switching-class tilings, rather than just different presentations. The [Witt precision persistency result](https://github.com/eliottcassidy2000/math/blob/041002b7592c75a82eed51fac0e345edf0238c43/research/witt-clock-digit-loss-lp-persistency.md) suggests retaining the forced sector before optimizing: here the constants/zero-sum split pins the axial and mixed eigenvalues separately. The [21-point unit-distance census](https://github.com/eliottcassidy2000/math/blob/041002b7592c75a82eed51fac0e345edf0238c43/01-canon/theorems/THM-431-unit-distance-u21-equals-57.md) supplies a separate common-neighbor comparison: its graph extremum is not a Paley clock invariant, and the operator-norm order here does not come merely from the maximum common-neighbor count.

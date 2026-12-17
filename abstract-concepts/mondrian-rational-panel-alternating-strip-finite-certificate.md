# A finite certificate for an infinite alternating-strip Mondrian family

This extracts the reusable part of the [24-panel construction](https://github.com/eliottcassidy2000/math/blob/67700fc8ae9ec4c3bd10aa8bcac822b05d420ec0/research/mondrian-integer-squares-every-count-from-24-one-panel-alternating-strips.md). The same alternating strip pattern is used with real lengths in [Dalfó et al., §5](https://arxiv.org/pdf/2007.09643).

Take a rational unit-square panel of n equal-area rectangles with distinct widths, and suppose the largest normalized width or height is strictly less than n/(n+1). Add one full-edge strip at a time, alternating axes and starting horizontally. At every stage all strips are mutually noncongruent, because their long sides strictly interlace. None can match a tile in the original panel, because the ratio of the panel's two scale factors never exceeds (n+1)/n, and a strip long side exceeds both dimensions of every embedded panel tile. The same bound makes the designated long side strictly longer than the short one. All that remains is the finite rational forbidden set F={h_j/w_i}, including the diagonal.

Let r_m be the horizontal-to-vertical scale ratio after m insertions. The sequence r_(2k) increases, r_(2k+1) decreases, and they converge to the same L. Their paired factors are
```
r_(2k) = product over j=0,...,k−1 of (n+2j+1)^2/((n+2j)(n+2j+2)).
```
The limit is irrational: when n is even, this is a rational multiple of the shifted Wallis product 4/π; when n is odd, it is a rational multiple of the classical Wallis product π/2. For the even case, writing A_m=(2m)!!/(2m−1)!! shows that the unshifted product of the odd square factors through 2m+1 equals (2m+1)^2/((m+1) A_m²), with limit 4/π. Shifting the starting index divides by a finite rational product.

Thus to certify that the spiral works **forever**, do not need to compute π or prove an ad hoc tail bound. For each rational f∈F, advance the two parity subsequences with exact rational arithmetic until either a term equals f, or f is strictly outside [r_(2k),r_(2k+1)]. Every f eventually reaches one of these cases because it cannot equal L. If none ever equals a term, the certificate consists of finitely many rational crossings, followed by a proof that no remaining term can equal any f. Conversely an equality in this procedure is an actual rotated coincidence (or square) in that marked spiral, not just a failed sufficient test.

For the 24-panel seed, only four f lie in the reachable interval, and the exact test succeeds. The guarantee is about this spiral once the bounded seed dimensions hypothesis is verified. It does not bound minimal side lengths or imply a universal piece-count minimum for other tiling grammars.

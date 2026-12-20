# A cubic extension restores the trace sign without a marked color

Suppose the separable cubic f defining E: y²=f(x) has no root over F_p. At p>3 one can recover the signed trace using ordinary triangle counts without reading a named color or distinguished vertex, by combining the base field and its cubic extension. This is an alternative to the [named-color flip](https://github.com/eliottcassidy2000/math/blob/fbb913b5ce134ed24904d864e46c1911c86c30ee/research/gauss-elliptic-two-triangle-counts-no-root.md).

Use the [two-shore formulas](https://github.com/eliottcassidy2000/abstract-structures/blob/5058ea0eaeb029fbcdc1fece4ef15f74d267b99d/abstract-concepts/elliptic-two-shore-triangle-trace-all-odd-primes.md), which have the same proof over any odd finite field (the elementary distinct-translate correlation still holds). At p the squared score energy, equivalently one averaged triangle count, gives a_p². Irreducibility means f has exactly three roots over F_(p³). The difference of the two cubic-extension triangle views is then 3a_(p³). If λ and μ are the two Frobenius roots, λ+μ=a_p and λμ=p, so a_(p³)=λ³+μ³=a_p(a_p²−3p). Hence the signed trace is

    a_p = (extension triangle difference) / [3(a_p²−3p)].

The denominator cannot vanish at p>3, since 3p is not an integer square. It is not necessary to read the chart's individual signs, though the two root-assignment views still have to be provided in their named order. For the root-free example y²=x³+x+1 over F₅, a₅²=9 and the extension difference is 54, giving a₅=−3.

The characteristic-3 exception is real. For y²=x³−x+1 the cubic has no root in F₃, a₃=−3, and a₂₇=0. Its quadratic twist has the opposite trace but the same squared trace, and the cubic-extension sign test cannot distinguish them. Here a marked source or named-color flip remains necessary for these particular views. This is a local finite-field encoding of the Euler factor, not a rational-rank result.

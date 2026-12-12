# Erdős #600: finite obstruction models

These notes concern restricted host families. They are not proofs of the general Erdős problem.

## Ternary affine-polar voltage covers

[Complete cap-two escape proof and runnable replay](https://github.com/eliottcassidy2000/each-problem/blob/0ea70234861872919c19135210ebcc7216df6467/erdos-600/arbitrary-ternary-cover-cap-two-escape.md): every connected triangle-preserving ternary cover of the 81-point base admits a full matching of insertions. The conclusion also holds when a connected abelian deck has a quotient of order three.

The reusable reduction is to (1) optimize the linear moment/gauge chart, (2) eliminate every quadratic monomial involving a lower filtration coordinate before testing the highest coordinates, (3) multiply the resulting equations and reduce using x³=x, and (4) split the few residual leading assignments into projective charts before lifting them. Merely extracting the highest positional coefficient gives a much weaker obstruction.

- [First-moment degree filtration](https://github.com/eliottcassidy2000/each-problem/blob/dc135ece7427e0d1cde171665b0ea7a7e39b99e4/erdos-600/arbitrary-ternary-voltage-moment-filtration.md).
- [Quartic certificates](https://github.com/eliottcassidy2000/abstract-structures/blob/a0d3eb6a17d8e9c0e32aa0667d2e1c68300497e1/mechanisms/euclid-erdos600-arbitrary-ternary-degree-three-reduction.md).
- [Cubic projection and elimination](https://github.com/eliottcassidy2000/abstract-structures/blob/de25400a68071eabfac5966ed7c83922bae9d8ef/mechanisms/euclid-erdos600-arbitrary-ternary-degree-two-reduction.md).

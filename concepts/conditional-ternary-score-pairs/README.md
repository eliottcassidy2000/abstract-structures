# Conditional ternary score pairs

Two rows of a sign matrix either agree or disagree on each untouched ternary input coordinate. The fan application uses the symmetric law (1/6, 2/3, 1/6), not the uniform law. After signs are absorbed by symmetry, the joint score law is the pushforward of two independent one-dimensional trinomial sums under (U,V)↦(U+V,U−V). The conditional expectation of any quadratic sum of row-local costs can therefore be computed exactly, before fixing one more input. This preserves marked row-pair structure without enumerating full fan assignments.

[Four-port derandomization](https://github.com/eliottcassidy2000/math/commit/de86debb4cfcd10f953321f9aa2def4d5432e17c). The computed lower bound is sharp for the stated Gaussian construction, not known sharp over all fans.

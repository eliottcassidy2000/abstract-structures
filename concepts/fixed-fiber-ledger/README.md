# Fixed-short ledger

## Operation

Keep the short-cycle polynomial, not merely the interface, when comparing consecutive gluing intervals.

## Scope and smallest useful check

An interval in a coarser fiber may not overlap any interval in the finer fiber. [Source](https://github.com/eliottcassidy2000/math/blob/d04e2df7303383763f10870c42d265967b770203/05-knowledge/results/chanpak_vitali_short_fiber_capacity_20261209.md)

[Originating atlas entry](../../cards/kaczynski-observation-gluing-atlas.md).

## Prescribing a first arithmetic hit

[Erdős–Straus full-prefix CRT obstruction and terminal hit](https://github.com/eliottcassidy2000/math/blob/3b99c9b7b035eb3e504d85c860bd09127450eb78/research/erdos_straus_exact_logarithmic_first_type_ii_rows_20261214.md): the residue +1 blocks the whole primitive-ratio fiber in every earlier row, including composite moduli. A fresh prime coordinate forces the designated row, and a least-prime bound controls actual input height. This rules out a universal sublogarithmic search window for that Type II coordinate, not the conjecture or a different denominator coordinate.

## How many first-hit rows survive the complete prefix?

[Exact numerator-four row count](https://github.com/eliottcassidy2000/math/blob/319d400bf4be8706c3430c9909439661bbc04080/research/erdos_straus_full_prefix_complete_m4_and_density_20261214.md): prime rows and compatible 3q rows exhaust the fixed +1 construction. A dimension-3/2 sieve bounds incompatible 3q indices by O(K/(log K)^(3/2)), so the number of forceable first rows through K is (8/3+o(1))K/log K. This is a count over row indices, not over the actual input primes realizing them.

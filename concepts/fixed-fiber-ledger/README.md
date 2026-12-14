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

## A fixed row, many numerators, one common prime

[Ordinary predecessor-distance lcm and synchronized Type II lifts](https://github.com/eliottcassidy2000/math/blob/8ea158c6390a49d667a430eb8957418519bde9fc/research/erdos_straus_fixed_row_numerator_periodicity_and_simultaneous_lifts_20261214.md): the terminal overlap is gcd(mY−1,lcm(1,…,Y−1)), so the successful numerator classes are periodic. Only rows 1, 2, 3, 4 and 6 are attainable at every numerator. Growing a fresh prime power along an exponent period preserves the same primitive pair; a single reduced CRT class then realizes any finite group of those numerators at the same row and input prime.

## Identical marked components versus a small physical alphabet

For an exact unit-resize score, first fix the signs on a supplied small separator. The remaining small components are interchangeable only when their effective weighted-degree marks agree. Keep multiplicities by marked component and use one integer count per local response; a fixed-dimensional integer program decides feasibility and lifts a witness. It does not give uniform sampling: different response assignments carry multinomial weights. [Proof and connected cactus obstruction](https://github.com/eliottcassidy2000/math/blob/e04c64f9395cc9bb99160656e5a4c2ba7468c3c9/research/erdos600_exact_score_connected_cactus_and_bounded_mark_decision_20261214.md). A small physical alphabet alone cannot bound the size of these responses: [long path wires](https://github.com/eliottcassidy2000/math/blob/bfb0cee68a226c3a5c5592fdd44b6e412efef0ae/research/erdos600_exact_score_hardness_connected_degree_four_path_alphabet_20261214.md) still carry many explicit counts on degree-four bases.

## Signed neutrality survives only with the right load

On a triangle-decorated movable forest, shifting each low residue by one turns uniform page charge into an adjacency equation. Leaf-pair elimination preserves the integral right-hand-side marks, and their residual gcd gives the exact modulus test. Subcubic examples can pass any prescribed finite dyadic depth without satisfying the integer equation. For unprescribed tags in {−1,0,+1} at level two, an exact solution decomposes into two binary neighborhood covers, so the zero tag is unnecessary even though sign is essential. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/34c151531c6fd698d51c0199bfd3745a600a3fd6/research/erdos600_forest_wire_neutral_charge_modular_obstruction_20261214.md). Compare the [odd-path quarter clock](../../abstract-concepts/exact-score-path-endpoint-quarter-clock.md); forced zero payload sites require additional checks.

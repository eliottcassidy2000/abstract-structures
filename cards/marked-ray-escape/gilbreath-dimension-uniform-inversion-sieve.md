# Triangular inversion versus the dimension cost of a prime sieve

[Full proof and quantitative limits](https://github.com/eliottcassidy2000/math/blob/2ac63987009541eadd2978bb6f1dd7490bcddeeb/research/gilbreath_growing_depth_and_run_dimension_uniform_prime_sieve_20261214.md).

Read this alongside [the rowwise diamond curvature card](gilbreath-rowwise-diamond-curvature-two-factor-prime-veto.md). Constant curvature can make the entire signed array simple, but the next-endpoint inversion does not assume any curvature. It sees every comparison branch as a composition of scalar absolute-value folds. Keeping the common gap translation free and solving for right endpoints in order is a triangular change of coordinates with at most 2^d branches per prescribed height, even for heavily overlapping cones.

| Object | Cost or freedom |
| --- | --- |
| Free common gap translation | One input degree of freedom, not another output constraint |
| Next prescribed height | One input coordinate replaced by one output coordinate, with at most 2^d lifts |
| Unknown recurrence or periodic output shape | Use the number of allowed full vectors, not the number of comparison-sign patterns |
| Fixed physical prime packet | Dimension k; Selberg loses exp(O(k log log log X)) after omitting bad primes |
| Independent small wheel characters | Still unresolved on the actual primes; the last step discarded bad wheels |

For logarithmically growing moduli or literal zeros, this proves a density saving with d and r growing together like a small multiple of log log X. For fixed modular colors, invertibility is not a substitute for prime occurrence or signs. The next route is to retain a wheel-weighted rather than unweighted output family and test how much multiplicity survives before the arithmetic sieve.

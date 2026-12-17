# A cyclic simplex metric can forget Hamiltonian-path counts

Use this when a cyclic tournament's labelled simplex metric fixes closed-walk traces but might not fix simple paths. At order 27 there are 54 interleaved four-chart fibers with shell partition {1,3}|{2}. Exact Hamiltonian-path counts separate the two converse pairs in every fiber. The counts with fixed middle vertex already separate 45 fibers mod 4 and all 54 mod 16. Consecutive-block fibers instead have a direct Hamiltonian-path bijection; interleaving is essential to this example.

To count paths, pin the middle vertex at zero. Split the other vertices into prefix and suffix sets. Translation gives a one-entry-per-subset recurrence for paths ending at zero; negation and path reversal use the same table for the suffix. Multiply independent prefix/suffix counts and sum over complementary sets. This is a finite obstruction to inferring the Chan–Pak statistic from the metric, not an attainment theorem.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/533b20bc2533a200b68ce733cd228a52a18f943f/research/circulant-27-interleaved-metric-fibers-exact-hamiltonian-path-separation.md)

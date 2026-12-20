# Ordered Frobenius sliding checks at finite precision

For ordered nodes with v(a_j−a_i)=e_i, test all b-subsets by consecutive b-windows alone, even modulo t^N. The clipped visible gluing gaps are min(E_i,(N−s_i)_+), where s_i is the sum of recent depths in the current window and E_i the sum of earlier depths.

**Named benchmark.** Five depths 1,2,4,8,16 use three triples instead of ten. Hidden factors t and t³ appear at different precisions. [Proof and independent finite-rank replay](https://github.com/eliottcassidy2000/math/blob/7b0497b2e1ec95400ac2daef897c23cc46ada96b/research/fermat-bsd-ordered-frobenius-finite-precision-sliding-gluing.md).

**Reuse.** [Residue-tree precision](../concepts/residue-tree-precision/README.md) tracks the contacts; the marked Smith transformation here proves lifting the individual windows to one sliding-lattice tuple. Do not infer arithmetic mixed-family or endpoint transfer from the finite chart.

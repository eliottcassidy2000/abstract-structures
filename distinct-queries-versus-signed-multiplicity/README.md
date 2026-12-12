# Distinct queries versus signed multiplicity

**Objects.** A linear read register at fixed digit precision, and a decoder given as an integral signed combination of read rows. The support counts positions that must be measured; the coefficient norm counts read contributions with multiplicity. A value can be read once and multiplied by two.

**Move.** Keep the optimal dyadic inverse, but use local blocks whose row combination contains repeated query coefficients before composing blocks. The saving compounds in support without decreasing the signed norm. A lower bound on norm cannot be repurposed as a lower bound on measured positions.

**Worked test.** In the [balanced-split matching inverse](https://github.com/eliottcassidy2000/math/blob/09fbac63cc3014fb19af62586498e6942b4f9acd/05-knowledge/results/balanced-split-three-pair-block-sparse-matching-inverse.md), six physical readings on six marks are enough at mod 8. Their exact decoder has coefficients −1,−1,−1,2,1,1, so the signed count is still seven. Grouping the even and odd three-pair Walsh pieces across blocks lowers the distinct-query growth base while preserving the precision. The six-position lower bound is a finite row-span test over Z/8.

**Limitation.** The particular upper bound measures distinct nonadaptive matching queries for one named parity. It does not price adaptation, binary-only input restrictions or the optimum number of queries needed to recover all parities together.

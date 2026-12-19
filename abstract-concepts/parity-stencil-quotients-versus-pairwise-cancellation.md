# Quotient dynamics versus cancellation on a pair

The [full stencil classification](https://github.com/eliottcassidy2000/math/blob/92c883b38f17f80acaf81ce215b67411d18a8a7e/research/binary-local-rules-exact-quotients-all-parity-stencils.md) distinguishes two uses of the same parity observable.

* **All rows:** a width-m local rule descends through a span-n XOR stencil precisely when it is linear in the hidden initial min(m,n) bits plus an arbitrary function of the internal stencil readings. The periodic global kernel forces each local derivative in an invisible direction to be constant; two disjoint windows with the same kernel phase prove this.
* **A named pair:** the Rule 30 staircase and single-seed histories differ by an alternating half-line with a moving boundary. The second parity layer erases the bulk and leaves one bit at even times and three at odd times. Further levels are overlapping Pascal fronts.

The second kind of cancellation does not imply the first. Rule 30 never descends through a nontrivial finite XOR stencil on all rows. This is a useful test for proposed Gilbreath compressions: identify a closed quotient or prove that the relevant marked histories remain in a restricted family. A parity observable also forgets integer height, so neither mechanism forces Gilbreath's leading one or proves a Rule 30 prize.
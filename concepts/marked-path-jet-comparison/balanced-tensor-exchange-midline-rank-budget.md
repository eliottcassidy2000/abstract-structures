# Balanced tensor exchange: a midpoint budget

A typed exchange of two full equal-size tensor registers is not a scalar readout. In the Tate preprint's tensor model, routing a low-rank additive correction along the midpoint between the shores splits the cost of gathering and redistributing the registers. With sublinear moved bit budgets and bounded layer count, this rules out an exchange plus correction of rank fraction bounded by any fixed constant below 1/256, for all sufficiently large sizes. The result is a sufficient bound, not sharpness or a Tate proof audit.

For tournament applications a scalar Hamilton-path count cannot be substituted for the typed exchange. A transfer must specify compatible independent marked inputs, an allowed set of readout completions, and a map that preserves the layer and rank-error costs.

[Proof, primary source and finite check](https://github.com/eliottcassidy2000/math/blob/57216f0f0c4bfd11e5cef1cde8ffc84e285f4dc2/research/heraclitus-tate-exchange-balanced-midline-rank-budget.md).

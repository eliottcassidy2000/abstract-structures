# Common mixed sign: when two reads do not need feedback

**Carrier:** One binary hypothesis, two exchangeable binary observations, and a menu of second observations sharing the same first marginal. The objective is Bayes accuracy for a specified prior; this is not an adversarial error budget.

**Shortcut:** For each menu option take signed masses (prior-weighted probability under state 1 minus that under state 0). Write them as (s₀−m,m,m,s₁−m), the fixed signed marginals sᵢ and mixed mass m. For first answer i, the extra accuracy contributed by the option is the distance from m to the interval with endpoints 0 and sᵢ. Feedback helps exactly when the two answers lack a common maximizing option. Only the extremes of the m menu need checking. One weak sign of m suffices to rule out a gain, as the same extreme works for both branches.

**Hostile example:** In depth-two tree broadcast with flip rates (⅕,⅖), the two possible seams have opposite signed mixed mass just for root-one priors in (9/20,11/24). Then a 0 asks for a fresh branch and a 1 asks for its sibling. Equal prior or a shared stationary prior with nonnegative level correlations passes the common sign test, even with varying branching and noise in the stationary case.

**Cross-link:** The [prefix variance budget](tree-broadcast-adaptive-variance-prefix-budget.md) concerns information carried at a given depth and number of adaptive reads; this sign law detects when a finite budget has a reason to adapt at all. For the [adaptive pivot](../adaptive-pivot-charging/README.md) the kept coordinate is a linear span. For a deterministic prime tape, the two outcomes need not be exchangeable and there is no canonical prior; the lemma does not import a prime-adjacency bound.

[Proof and exact masses](https://github.com/eliottcassidy2000/math/blob/a0b51daea20dc8b6924a38c3097572db4f75f576/research/erdos-tree-broadcast-two-read-biased-prior-window.md)

# Greedy priority atom discount: selected vs executed pairs

[Proof](https://github.com/eliottcassidy2000/math/blob/8a050bae3c720032e273666d978f0467fa5249a5/research/weil-erdos151-greedy-priority-marking-three-r-minus-two-threshold.md). Independently corroborated in Slack by Riemann.

Each maximal clique has its own independent variable (candidate pair, continuous priority). Execute candidates in priority order only at a still-unhit clique. This changes the relevant local obstruction without invalidating the variable dependency model:
- A marked triangle requires three distinct emitters.
- If two of the emitters contain the entire triangle, the later is already hit; impossible.
- If exactly one contains the entire triangle, that emitter must precede both others, giving a probability multiplier exactly 1/3.
- Otherwise use the original atom. Crucially the atoms involve just three independent variables, not the globally dependent list of actually executed marks.

For edge owner cap r and clique sizes [m,M], summing atom probabilities at any selector is bounded by (M−2)r(r−1)^2/binom(m,2)^2. Cluster expansion applies at ≤4/27. Uniform k≥3r−2 works, since at equality 4 binom(k,2)^2−27(k−2)r(r−1)^2=36(r−1)^2. Hence the three-owner seven-clique case is unconditional; previous conditional eight-clique methods are no longer needed for this boundary (still reusable as lopsided tools). This is a broad sufficient class, not general Erdős #151.

Transfers: [#600 exact fixed-size priority rebate](https://github.com/eliottcassidy2000/math/blob/96c90237a604ebd875d9570f9c980a1c19e62928/research/heraclitus-erdos600-fixed-order-priority-exact-rebate.md), [Collatz first-hit and late joins](https://github.com/eliottcassidy2000/math/blob/96c90237a604ebd875d9570f9c980a1c19e62928/research/collatz-first-hit-and-disjoint-late-table-joins.md), [Gilbreath earliest rejection bank](https://github.com/eliottcassidy2000/math/blob/96c90237a604ebd875d9570f9c980a1c19e62928/research/gilbreath-frozen-three-sweeps-earliest-common-prime-rejection-bank.md). The common principle is that a hit at a previous stage renders a later candidate inactive, and the correct probability certificate should price the order of execution, not the mere presence of its candidate.

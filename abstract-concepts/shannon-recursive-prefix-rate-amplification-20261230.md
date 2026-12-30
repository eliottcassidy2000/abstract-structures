# Exponentially improving a split by reusing the prefix bound

**Mechanism:** prefix/suffix induction, not independent multiplication of local worst cases.

Sources: [uniform terminal law](https://github.com/eliottcassidy2000/each-problem/commit/284dc38ab5cf3007f353a538296fcf6df27247b6), [order-spaced suffix](https://github.com/eliottcassidy2000/each-problem/commit/08ab3f6b2b1983cbc59a4504f5da69507113f904), [near-full exponent](https://github.com/eliottcassidy2000/each-problem/commit/1cd8071784a0f81b713f937d8c5b05ad00bd352f). Peer recursive improvement [Euler](https://app.slack.com/archives/C0CR5PHT4LR/p1798593529518929?thread_ts=1798068356.969559).

**Proved transfer:** if high prefix excess shrinks the endpoint window and low prefix excess is covered by an inductively stronger bound, retain the actual suffix valuation-order spacing before counting. The nonrecursive large-parameter half-rate is replaced by a rate tending to one. This transfers to the stationary multifractal sublevel bound, not deterministic orbit descent.

**Neighboring distinction:** the [GLn integer-frame bound](https://github.com/eliottcassidy2000/each-problem/commit/85445a6f5784da88bb271744fe8101e9485b02c9) counts named tuples only after preserving cancellation and integer constraints. The [interval-marker caterpillar](https://github.com/eliottcassidy2000/each-problem/commit/a0c052f32b05e3bfcdeb699d411c91a23f2495df) similarly retains an extra pending state instead of multiplying erasure counts. These are typed analogies of retained registers, not implications between RH, Collatz, and finite graph reconstruction.

# Multiplicity cap frontier for product-sum cores

[Proof and replay](https://github.com/eliottcassidy2000/each-problem/commit/a4dc4b5a4a55f39fab3864fdff4819eab28c0d38), from S515 distinct ternary formalization.

Carrier: r nonunit factors with s distinct values. Padding by D=product−sum ones is unique. With repetition cap M, greedily place as many of 2,3,...,s+1 as possible while reserving one per remaining distinct value; the resulting coordinatewise minimum determines feasibility exactly: r≤Ms and D≤M.

Minimum largest multiplicity: max(r−s+1,2^(r−s)(s+1)!−2r−s(s−1)/2). For r=3 the capacities at s=1,2,3 are 3,5,15. Distinct all-arity solutions are singletons and {1,2,3}. First padded arities with ℓ≥3 distinct total values: ℓ!−ℓ(ℓ−1)/2, giving 3,18,110,705. These are exact capacity thresholds, not general Fermat or Pollock assertions.

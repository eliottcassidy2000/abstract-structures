# Intrinsic phase-layer contraction

For each layer S, let its smaller active sets generate a connectivity partition of S. These are exactly the internal connections forced without S, since crossing constraints can all be satisfied via outside stars. Contract that partition. A pair reads S only if it joins distinct quotient blocks.

Across all layers, no laminar split is needed. Maximum-weight omitted pairs are a deterministic weighted linear matroid-parity instance when every pair has at most two live occurrences. With b exceptions branch only on those exceptions. A four-site layer over a two-edge path gives a worked example where a pair counted by every laminar split is actually redundant.

[Proof, example, and precise maximality](https://github.com/eliottcassidy2000/math/blob/40ab4f0a7a3fb4b8c9ec6c9b51430f88fb57ed22/research/satake_phase_intrinsic_layer_contraction_and_weighted_parity_20261214.md).

**Hardness with binary local quotients.** [Exact rank-one reduction](https://github.com/eliottcassidy2000/math/blob/16646dc202f629fb3378ba3f0fae24d18439280e/research/satake_binary_intrinsic_quotients_load_three_set_cover_20261214.md): if every quotient has only two blocks, the bank is set cover (edge cover at load two). Binary side trees realize an NP-complete load-three case with a squarefree anchor and six-site layers, even though each nontrivial quotient needs just one read. This rules out replacing a global overlap restriction with a bound on the rank of individual quotient graphs.

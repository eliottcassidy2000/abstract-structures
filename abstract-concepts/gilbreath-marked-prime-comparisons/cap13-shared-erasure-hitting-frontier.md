# Cap-13 shared-erasure hitting frontier

Only optional prime tests can lose slots, and all optional tests lose the same physical slots. Keep the fold itself and the five mandatory tests intact.

For each bad cone, choose one entire endpoint residue class from every optional prime that vetoes it. The union is the literal erasure required to fool those tests. Small unions form a hypergraph on endpoint slots, and protection is a minimum hitting set in that hypergraph. Erasing fewer slots than every edge size automatically protects the row.

At cap 13 the exact unprotected cutoffs for one, two and three erasures are 44, 46 and 48. Keeping depth 43 instead has exact protection costs 8, 23 and 31. At two erasures the reduced hypergraph is a graph; at three it is not. Protection is about shared physical slots, not one independent failure marker per prime.

[Proof and exhaustive replay](https://github.com/eliottcassidy2000/math/blob/ab88863bd707e48afcdcc38804e3689906094d06/research/fermat_gilbreath_cap13_exact_shared_erasure_protection_20261214.md).

# Joint two-mark staircase bank

**Aliases:** margin coupling, four membership banks, two independent protected reads.  
**Carrier:** four W-step intervals of sums, indexed by membership in two marked sets, with a fixed grand total.  
**Operation:** fill the both-marked bank first, then empty the neither-marked bank. This does not decrease either coordinate. The remaining two banks trade along a W-step line, with ceilings U and V and fixed sum C. Add (U,V,C) across disjoint spans under one shared wheel phase, then test rounded lower quotas together. A union of such segments can be represented by a bank of triples rather than all individual integer witnesses.  
**Preserves:** joint lower-threshold feasibility, including the residue rails and a witness.  
**Forgets:** nonmaximal points (so not exact equalities), endpoints that were not fixed, and actual primality.  
**Counterexample:** positive half-gaps (1,1,3), first and second slots independently marked, fixed sum and omission 1 mod 7 from starting label 0. Either can gain one, but both gaining one forces (2,2,1) whose prefix label 8 hits the omission.  
**Next test:** exact two-coordinate reads have a one-span four-interval elimination; determine when Minkowski gluing can preserve the full interior without storing every witness. Three marks already need more than a line.  
[Proof and replay](https://github.com/eliottcassidy2000/math/blob/782f570c47468d9bc99095b14870e6007a7510ba/research/heraclitus_gilbreath_two_mark_staircase_wheel_inverse_20261214.md)

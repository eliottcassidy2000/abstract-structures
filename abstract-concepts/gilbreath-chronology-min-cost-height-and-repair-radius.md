# Chronology: the final height does not price the repair

**Exact carrier.** A merged height, a marked ordered list of hot drivers, and the cumulative counts of unit ticks before them. The L1 distance between cumulative count vectors is exactly the number of adjacent unit–hot exchanges. This uses [corrected swap balls](https://github.com/eliottcassidy2000/math/blob/eb9d074e462f4b659af8f0f2f19698df0628f854/research/hadamard_gilbreath_chronology_balls_20261213.md); the budget-one shelf in the worked example is {0,2}, not {0,2,4}.

**Sharp failure test.** From a true merge into 1, keep hot drivers (n+1,n−1,n+1) in order and assign all n ones between the first and second. It finishes at 2, but 2n−1 unit–hot swaps are necessary and sufficient to make it binary. The only successful cumulative count vectors are (0,0,0) and (1,1,1). The diagonal can be realized by a positive integer gap row, not necessarily prime. With just one hot driver, a repairable endpoint two is always within two swaps. Thus the integer overrun alone need not control the distance to repair.

**Algorithm.** Min-plus contraction on states (number of hot ticks used, number of units used, exact height) reads the minimum repair cost without explicitly ranging over budgets. Appending a hot tick pays the absolute difference of observed and candidate cumulative unit counts; appending a unit is free on this state graph. A marked K4 can give the fixed state parity, but not replace the height. This is a finite comparison of synthetic orders, not a license to reorder a prime sequence or an absolute-shtuka construction.

**Next arithmetic test.** A real-prime proof needs a deadline paid in the observed order, e.g. by a sufficient capped suffix; counting hypothetically repairable orders or their endpoints omits the timing cost.

[Proof and exact tests](https://github.com/eliottcassidy2000/math/blob/200b1e27707842cb37c86e3d1bd06e3ba1e44366/research/fermat_gilbreath_chronology_min_cost_and_unbounded_repair_20261213.md).

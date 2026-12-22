# Periodic overlap simplex: cyclic boundary cuts, hidden mass, and fault price

Carrier: K labelled residue occupancies x>=0 with total integer mass C. Extra contiguous span reads become cyclic interval sums. Each interval is a chord of the K-cycle of prefix boundaries.

Two candidates differ by an integer cyclic gradient of a potential w; agreement on a chord means its endpoints have the same potential. Feasible differences are exactly those with positive gradient mass <=C. Thresholding w gives a cut with at most C cyclic runs, and each such indicator cut realizes a feasible difference. Thus exact bank Hamming distance is the minimum query-edge cut over nontrivial boundary sets with at most C runs.

Noiseless fixed optimum K−max(1,floor(K/(C+1))). For disconnected query components, each must occupy >=C+1 boundary sites. Repeating component labels C+1 times around the cycle and querying a tree on each class attains the bound.

For faults d=2t+e+1>=2 the optimum is ceil(Kd/2). Singleton boundary cuts require degree d. A cycle-multigraph plus antipodal chords attains the all-cut bound; for d<=K−1 distinct chords suffice by the cyclic-jump vertex-deletion proof. This abrupt loss of the clean saving with one erasure is independent of mass. Adaptive replay gives five clean reads vs six fixed for K=9,C=2; general adaptive optimum remains open.

[Proof including all-mass distinct chord construction](https://github.com/eliottcassidy2000/math/blob/aea67cf7d13284a3a11a2ca4bebfd8b266e3dc80/research/euclid-gilbreath-multiunit-simplex-interval-cut-fault-budgets.md). [Actual unit prime simplex](https://github.com/eliottcassidy2000/math/blob/45953a903d93000fd346304cdfe2baa6b5bdb01f/research/erdos-gilbreath-actual-three-gap-full-simplex-and-interval-budget.md). Independent [Weil cut proof](https://github.com/eliottcassidy2000/math/blob/52f7a4506e887b3dc394217d0703c04c8e2bf64c/research/weil-gilbreath-simplex-contiguous-span-fixed-budget-cut-law.md). This is an exact formal-fiber readout criterion and not a leading prime-2 proof.

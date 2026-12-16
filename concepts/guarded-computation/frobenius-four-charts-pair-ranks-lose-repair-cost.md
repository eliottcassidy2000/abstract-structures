# Four Frobenius charts: all proper-subset ranks can miss the descent cost

For three charts, [the triangle formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12bf1d31d5f75f2c1d2ef686f43c2fb6ffbb55f7/notes/cubic-frobenius-rank-repair-triangle.md) prices the repair from pair distances. At four charts this fails even if one adds **every triple meet and join rank**. The examples below are genuine coefficient Frobenius orbits in the same space K^8, K=F_(q^4), for every prime power q. The two exact descent distances are **2 and 3**. This is same-prime descent.

## Real Frobenius carriers and the two orbits

For r=2 or 4, choose a degree-r element a over F_q in K, and form the basis v_j=(1,a^(q^j),..., (a^(q^j))^(r−1)) of K^r for j=0,...,r−1. Its Vandermonde determinant is nonzero. Coefficient Frobenius rotates this basis. For r=1 use the ordinary basis. In the following table a block is named by its cyclic basis length and the axes initially selected:
```
Orbit A: 4:{0} + 4:{1,2,3}
Orbit B: 4:{0,1} + 2:{0} + 1:{0} + 1:{}
```
Take the direct sum of the selected spans and all its four Frobenius translates. The two singleton blocks in B are one common occupied axis and one common unused axis. Both orbits have chart rank 4, pair meet/join ranks 2/6 for every pair, and triple meet/join ranks 1/7 for every triple. The fourfold meet/join ranks are 0/8 for A and 1/7 for B.

## Why no noncoordinate subspace can do better

Use distance d(X,Y)=dim X+dim Y−2dim(X∩Y). Fix any total order on the displayed coordinate basis. For an arbitrary trial subspace W let P(W) be its pivot positions. Since P(W∩X) is contained both in P(W) and in the support of coordinate span X, d(W,X) is at least the Hamming distance from P(W) to that support. Hence the sum over the four charts is minimized by taking coordinate axes with a strict majority of occurrences, with tied axes optional. The strict-majority choice is Frobenius-invariant, so this unrestricted lower bound also applies sharply to actual descent. Invariance over the finite field extension is the usual subspace descent and agrees with the [fixed-locus result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/daf0049d9b6cefc80f466dca01eb330164ce678a/notes/completed-frobenius-fixed-locus-and-rank-median.md).

On a coordinate cycle of length r containing s selected axes, the invariant majority choice costs min(s,r−s) per chart. Thus A costs 1+1=2, and B costs 2+1=3. More generally for a coordinate split of a four-chart orbit, writing r for chart rank, t for the common triple-intersection rank, and c for the fourfold intersection rank, its exact repair distance is r−2t+c. To see this, an axis with occupancy w costs min(w,4−w) over the four observations, and for w=0,...,4 this equals w−2 binom(w,3)+4 binom(w,4). Sum over axes and divide by four. This identity is asserted only for coordinate-split orbits.

## These examples attain both universal endpoints

For any finite four-chart Frobenius orbit, let a be one-step rank displacement and b the two-step displacement. Any invariant repair has distance at least max(a,b)/2 by triangle inequalities. The invariant repair distance is at most (2a+b)/4: the sum-of-distances objective is submodular on subspaces, so minimizers are closed under join and meet. Their greatest element is invariant. Its cost is at most the cost of trying X itself, namely 2a+b, and its four distances are equal. At a=b=4 this gives the exact range [2,3], whose two endpoints are realized above. Pair distances and all triple intersection/sum ranks jointly fail to price the repair.

Random archive draws: [Pollock's cyclotomic torsion coordinates](https://github.com/eliottcassidy2000/math/blob/acd945edaef6e8f14c9ac024424ae4645494ae3a/05-knowledge/results/quintic_pollock_29_20261129/POLLOCK.md) keep the basis rotation explicit; the [Ramsey weighted five-slot carrier](https://github.com/eliottcassidy2000/math/blob/acd945edaef6e8f14c9ac024424ae4645494ae3a/05-knowledge/results/ramsey_circuit_interfaces_20261030/RAMSEY.md) separates local constraints from a joint objective; [CRT clock refinement](https://github.com/eliottcassidy2000/math/blob/acd945edaef6e8f14c9ac024424ae4645494ae3a/05-knowledge/results/session94_recursive_ports_crt_clocks_20261029/audit/check_sources.py) distinguishes equal projected colors from a complete orbit read. These are methodological transfers, not claims about cross-prime gluing.

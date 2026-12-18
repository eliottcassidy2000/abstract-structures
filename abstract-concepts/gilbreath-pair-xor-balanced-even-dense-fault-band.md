# Exact pair-XOR budgets throughout a dense fault band

[Ramanujan’s pair-XOR cut criterion](https://github.com/eliottcassidy2000/math/blob/fdc0f6696726814f986359c6f879f1f026fc9833/research/ramanujan-gilbreath-pair-xor-one-lie-sharp-graph-budget.md) and [Euler’s first two balanced levels](https://github.com/eliottcassidy2000/math/blob/3ed44e5aaffc1b284dd2486252c746ca3c24cdf7/research/gilbreath-pair-xor-balanced-even-top-two-fault-budgets.md) give a starting point. Here is the whole top band. Split the free positions into two equal even shores of size s≥6. The exact minimum size of a fixed distinct-pair bank with mixed-odd cut distance at least 4s−4−r is

    binom(2s,2) − rs/2,  for every integer 0≤r≤s/2.

A bank of distance D handles e wrong pair answers and h flagged erasures whenever 2e+h<D. A cut is mixed-odd when each shore contributes an odd number of flipped positions. The total parity side information removes all other target-changing differences. Each mixed-odd position set can be realized even with the exact first moment and residue histogram held fixed: assign half of those positions to 0 and half to 1, exchange both labels there, and perturb a suitably scaled strict template. Hence no additional compression of the lower-bound cuts is justified from those side reads.

## Two-site cuts give the lower bound

Let H be the omitted-edge graph. For each mixed pair u,v, cutting those two sites forces

    deg_H(u)+deg_H(v)−2·1_(uv in H) ≤ r.

Every omitted degree is at most r: if one degree exceeds r, the displayed inequality forces the vertex to be adjacent in H to the whole opposite shore, so its degree is at least s. Yet the inequality also bounds its degree by r+2, and s>r+2 here. Let a,b be the maximum omitted degrees on the two shores. If a+b≤r then the total omitted degree is already ≤rs. Otherwise let t=a+b−r>0. By taking a witness of degree b, all first-shore vertices with degree above r−b must be its neighbors, so at most b vertices can exceed that cutoff and each exceeds it by at most t. The other shore contributes at most a such exceptions. Thus

    Σ deg_H ≤ s(r−b)+s(r−a) +(a+b)t
            = sr − (s−a−b)t ≤ sr,

using a+b≤2r≤s. No assumption that the omitted graph is regular or stays inside one shore is needed.

## Larger cuts do not cost anything extra in this band

Delete the edges of an r-regular graph inside one shore only; on the even cyclic shore use symmetric steps plus the antipodal step for odd r. A mixed two-site cut loses exactly r from the complete graph. For any larger mixed cut choose its smaller side, of size k with 4≤k≤s. At most rk omitted edges cross it, so the queried cut has size at least k(2s−k−r). By concavity it suffices to compare k=4 and k=s to 4s−4−r. At k=4 this is 4s−12−3r≥0, and at k=s it is s(s−r−4)+r+4≥0, both for s≥6 and r≤s/2. Thus the optimum is attained. The proof prices the full band even when omissions were allowed on both shores.

The [Petersen seam trees](https://github.com/eliottcassidy2000/math/blob/main/research/gauss-heawood-petersen-perimeter-distance.md) likewise distinguish damage to a report from damage to the physical graph. The [diameter-two Moore pin screen](https://github.com/eliottcassidy2000/math/blob/1c57c70210b839d62119fe159971ed117902d7a7/research/moore-57-52-pin-exact-marked-partition-charges.md) suggests summing exception capacities rather than raw inequalities; the [primitive conductor erasure library](https://github.com/eliottcassidy2000/math/blob/60f6dbdf06addc2600905e2f5fdb4c3d2341d54e/research/dirichlet-grh-primitive-port-cycles-and-erasure-threshold.md) contrasts recovering some read with preserving a specified bit. None of these graph banks estimates the occurrence of a Gilbreath template on prime gaps.

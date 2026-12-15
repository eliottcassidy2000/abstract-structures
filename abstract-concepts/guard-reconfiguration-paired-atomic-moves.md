# Atomic guard moves need not change the component

**Carrier:** one safe residue choice per prime, each choice covering a finite labeled set of unwanted positions. **Feasible state:** exactly one position uncovered. **Move:** change one or two named choices at once. A two-choice edge is atomic relative to these endpoints if neither ordering of the two named single rewrites stays feasible.

Condition on the untouched guard choices before comparing changes. After choosing the first new residue, if two positions are still uncovered, the last guard must cover at least one of them. Thus two residues suffice to enumerate its candidates, regardless of the size of its unrestricted domain. The same residual tells which temporary holes each ordering would expose.

In the [span-498 replay](https://github.com/eliottcassidy2000/each-problem/commit/a8824a8d347e94d26ec57aa65c225b66a16757c2), two-choice moves add 4,403 atomic undirected edges but do not leave the 1,160-state single-choice component. A three-choice move does leave it. This separates local serialization, shortest-round cost, and global reachability. The residue-cover model does not assert primality of the marked positions. See [CRT guards](dickson-consecutive-prime-packet-crt-guards.md) and [the shared-cut bitset transfer](reflected-central-gap-bitset-transfer.md).

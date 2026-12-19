# Absolute fold depth limits the number of actual two-height preimages

The [parity-and-distance conflict graph](https://github.com/eliottcassidy2000/abstract-structures/blob/abafc6b95d9bb9a78d2795fe787f9192636e9768/research/shannon-gilbreath-paired-escape-distance-flow.md) is optimal for an arbitrary nearest-neighbor walk. A Gilbreath terminal read is much more specific: exactly i absolute folds with nonnegative integer creases, fixed by the past. This gives a further sharp restriction in absolute input units.

Let f=T_(c_i) o ... o T_(c_1), with T_c(x)=|x-c| on nonnegative integers, and i>=1. For d>=1:

* The set of inputs mapping to {0,d} has size at most 3*2^(i-1).
* To attain that entire count, the input interval (largest minus smallest such input) must have span at least 2^i(d+1)-2.
* The bound on count and the bound on span are attained simultaneously. The construction's creases are at most that span.

**Proof.** Reverse the folds. Undoing the last fold gives at most three possible values, c_i and c_i±d; the zero target has only one inverse. Every subsequent stage can at most double the set. If the full count is reached, every possible stage after the first must double: the current minimum must be strictly positive (a target zero has only one inverse), and the crease must be at least the current maximum B (otherwise the negative branch of B is invalid). In a doubling step the new extreme values are c-B and c+B, so its span is 2B. If another doubling is still needed, c>=B+1, hence the new maximum is at least 2B+1.

At i=1 the three initial values fit in span 2d, attained with c_1=d. At i>=2 the first reverse step must have c_i>=d+1 to leave a positive minimum, hence initial maximum at least 2d+1. All interior reversals use the lower recurrence B -> 2B+1. The last reversal therefore has span at least 2^i(d+1)-2. Start c_i=d+1, choose each interior crease B+1, and use B at the last reverse step; this attains the bound and every branch. Distinctness holds because the two reflected copies lie strictly on opposite sides of each crease.

Analogously a single target 0 has at most 2^(i-1) inputs and reaches that count in minimum span 2^i-2: start with the single inverse at 1 for i>=2, then use the same recurrence. For i=1 it has one preimage of span zero.

Consequently on a bounded gap alphabet, the total conditional mass of the largest 3*2^(i-1) atoms is an upper bound on two-height continuation regardless of parity distribution, and can be improved by one atom when the width for full attainment is unavailable. The conflict-graph bound should be imposed as well, not replaced. Already at depth one, four equally likely distinct even inputs give conditional escape at least 1/2 from {0,5}, for either parity offset, even though the nearest-neighbor conflict graph sees no edge. This is an actual-fold restriction, but it provides no uniform law for genuine primes at the depths needed by the [Chase–Hunter–Tao inverse theorem](https://arxiv.org/html/2607.08712v1#S1.SS4).

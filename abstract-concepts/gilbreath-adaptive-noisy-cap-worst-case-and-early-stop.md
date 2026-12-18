# Feedback does not lower the worst-case noisy cap budget, but does permit early stopping

[Hardy's fixed noisy-cap law](https://github.com/eliottcassidy2000/math/blob/732d7ffc0a14074c0b2069bb49005e77cfb55831/research/hardy-gilbreath-mirror-fiber-sharp-noisy-cap-probes.md) requires 2t+2 fixed probes against t arbitrary wrong reports for unknown parity or an even reflecting sum with known parity, provided M≥4t+12 and M≥23. The same worst-case lower bound holds with arbitrary **adaptive** choice of counterfactual append, even if physical probes may repeat. With one lie, feedback does provide a sharp conditional advantage: three probes suffice whenever the first two replies are incompatible, and this scheme also stops by three on every error-free transcript. Only certain compatible transcripts need a fourth.

## Adaptive lower bound

Each individual append has a colliding pair in the hard branches, by the fixed-bank theorem's single-probe argument. Following the first query, choose such a pair x,y and return their common cap. For the next t steps answer as x would on the query actually selected; for the final t steps answer as y would. Each hidden height incurs at most t false reports, on the *same adaptive path*. Thus no strategy of depth 2t+1 can guarantee decoding, regardless of the append menu. Hardy's fixed bank attains 2t+2. In the odd-sum branch with known parity the same split without the common first reply gives the usual 2t+1 lower bound; to attain for arbitrary t if needed, reuse an injective cap 2t+1 times only if physical rereads are allowed. The cited three distinct appends already handle t=1.

## An optimal conditional tree for one lie

For M≥23 use centers 0 and 1 (append 5 and 6) first. At center c in {0,...,6} the cap is max(|x−c|,M−|x−c|); only one center from this range can cause a given pair of hidden heights to agree. This follows from the exact fold formula in Hardy's note, since the prefix caps are at most 11. The first two replies give preimage lists A,B each of size at most two, and their intersection has size at most one. The true height lies in A∪B.

Choose the third center from 2,...,6 so that it gives distinct caps on A∪B. When the lists meet, the union has at most three elements, so at most three pairwise obstructions. When disjoint, pairs within A or within B already collide at one of the first two centers; only four cross-pairs can block a new center. There is always a usable third center.

- If A and B are disjoint, one old error is already forced. The third reply is true and identifies x.
- If A∩B={x0} and the third reply is x0's cap, x0 is uniquely consistent with at most one error. In particular all error-free histories stop here.
- If A∩B={x0} and the third reply is not x0's cap, only x0 and at most one rival x1 survive. Both have spent one error. If needed, a fresh fourth center separates them.

The early stop in the incompatible branch cannot always be moved before the third read: take two nonempty disjoint preimages and the transcript consisting of their two cap values. At that point either list can contain the true height. In contrast, a compatible two-reply transcript cannot be finished in just one additional probe whenever a one-error rival survives: reply with that rival's third cap, giving the intersection candidate one lie on the third reply and the rival no extra lie. This explains why the fresh cap bank improves conditional work but not worst-case protection. All probes reset to one integer edge; this is not a strategy for choosing genuine next prime gaps.

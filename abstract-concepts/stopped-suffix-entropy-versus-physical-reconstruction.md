# When does a stopped suffix force linear memory?

**Transfer test.** Let W be a random full word cut after a fixed prefix. Suppose outside probability o(1), the suffix determines W, and the suffix itself can be encoded as a coarse record B plus q trits C. Include q in B. If, given B and preceding trits, a continuation from the cut tests the next trit by three yes/no queries, a reader with b bits of memory and classification error ε on one uniformly selected trit (true answer tested half the time, other values one quarter each) satisfies

    H(W | good) ≤ H(B | good) + b + q_max [h₂(4ε+o(1)) + 4ε + o(1)]

for 4ε<2/3 and a deterministic good-case q_max. All entropies use bits. Simulate the three continuations from one saved state with a shared random tape. Error in the trit is no more than the sum of query errors. Apply the entropy chain rule, the error-indicator bound and concavity first at each q, then across q. The good event must be a property of W independent of the tested index and the reader's coins.

**Physical example.** In [alternating Collatz histories](https://github.com/eliottcassidy2000/each-problem/commit/1e45513ecddf61dbd8b49e8e19640099f126406e), the suffix fixes a residue. A separate height estimate makes it determine the actual positive cut endpoint. The record retains whole three-block waits, the missing trits are their phases, and the random return is the test location. For uniform active survivors the entropy gap exceeds 0.007N bits asymptotically.

**Failure of the analogy.** In the [synthetic Gilbreath sign chart](https://github.com/eliottcassidy2000/math/blob/5bbde02fa914818ed06f6c2f9fad449a1cad05e2/research/gilbreath_pure_gate_full_lower_chart_trailing_ones_disclosure_20261214.md), a stopped trailing-one count can have bounded average cost even at unbounded depth. It does not reconstruct the hidden sign word. A large worst-case chart or an equality test on many leaves is not a replacement for the entropy gap plus intermediate queries. Neither argument concerns an arbitrary forward orbit or the actual leading prime wall.

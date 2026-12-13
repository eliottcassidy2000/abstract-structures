# Exact randomized recovery of a promised transverse seam edit

Fix the known optimum partition and assume **exactly one nonzero transverse edit is promised to exist**. There are q rows, a d-bit quotient and at least two rows per quotient color. The minimax expected number of adaptive exact edge queries to recover both the row and the covector is
```
3q/4 − dq/[2(2^d−1)] + d−1/2 + d/(2^d−1) − 2/[q(2^d−1)].
```
For d=3 this is **15q/28+41/14−2/(7q)**. [Riemann's exact first-hit law](https://github.com/eliottcassidy2000/math/blob/be62c8934deee44d45e816ab6278b70c9637b104/research/additive-seam-promised-transverse-edit-random-detection.md) alone does not give this lower bound: a reader can in principle sacrifice first-hit time to leave fewer candidate forms after it. The proof below controls both costs together.

## Reduce any reader to a batch schedule

Use the uniform prior on the q(2^d−1) possibilities. Fix its private random coins, so all queries before the first positive answer lie on one all-negative path. At each row, a queried direction independent of its earlier incident directions releases respectively 2^(d−1), 2^(d−2),…,1 candidate forms capable of giving the first positive there. Each probe releases zero, one or two such packets; the packets at its two endpoints are disjoint. Thus there are q packets of each size 1,2,4,…,2^(d−1), partitioned into batches of at most two. This is a relaxation: do not require that an arbitrary partition arise from a physical probe bank. Ignore probes releasing nothing, which can only lower the cost. If one candidate remains at the terminal all-negative path, add it as a phantom final singleton batch but subtract one query from its cost. It is necessarily the last unit packet of its row. Before this possible terminal exception all packets have been used.

For a batch of size m, the optimal binary subtree after the first positive has external path length at least
```
L(m) = m floor(log₂m) + 2m − 2^(floor(log₂m)+1).
```
This follows by balancing the depths of m equiprobable leaves. If batch sizes are N_i, the total cost summed over candidates is at least Σ iN_i+Σ L(N_i)−1. Sorting the batches from largest to smallest only reduces the first term. In sorted order, writing n_h for the number of batch sizes at least h, gives
```
Σ iN_i + Σ L(N_i)
  = q(2^d−1) + Σ_h [binom(n_h,2) + w_h n_h],
w_h = L(h)−L(h−1), L(0)=0.
```
Here Σ iN_i equals the total size plus the sum of the minimum over each pair of batches.

## An integral convex certificate

Consider the target batch histogram obtained by pairing every equal packet, **except** the last two unit packets, which are separate singles. All q are even. For this histogram n₁=dq/2+1 and n₂=dq/2−1. In the layer 2^j<h≤2^(j+1) for j≥1, its value is n_h=(d−j)q/2. The increments are w₁=0,w₂=2 and w_h=j+2 in those later layers.

At each coordinate take a supporting slope s_h for the discrete convex function binom(n,2)+w_h n at the target histogram. The admissible interval is [n_h−1+w_h,n_h+w_h]. In particular choose s₁=s₂=dq/2+1/2, and use the midpoint (d−j)q/2+j+3/2 in later layers. For q≥4 the resulting sequence is nonincreasing. Let S(m)=Σ_(h≤m)s_h, so S is concave and S(0)=0. Give a packet of size a price S(2a)/2. A paired batch of sizes a,b pays S(a+b), at least the sum of the two prices by midpoint concavity. A single of size a pays S(a), at least its price by concavity from zero. Equality holds for pairs of equal size and singles of size one (because s₁=s₂). Thus the target histogram minimizes the supporting linear objective, and therefore the exact convex objective. This certificate is insensitive to the ranks or geometry of any competing query schedule.

Separating the final equal pair of unit packets reduces the summed objective by one relative to the all-paired schedule: one candidate takes one extra initial query, but both avoid a final one-bit decoding step. The permitted phantom correction saves one more. Consequently the global lower bound is the all-paired detection-plus-reconstruction value **minus exactly two queries summed over all candidates**.

## Attainment and uniform risk

Randomize the ordered quotient basis and the order within its perfect matchings, as in the first-hit optimum. Until the first positive, each probe releases a pair of equal packets. At a hit in phase j, each endpoint has exactly 2^(d−j) candidate forms. One extra query from a candidate row to a different lift of the other endpoint's color distinguishes the rows, and d−j basis queries give the remaining bits. The tail cost d−j+1 attains the balanced binary subtree bound. The one exception is the last edge in the last matching: if every earlier read was zero, exactly its two singleton endpoints can remain and their form is already known. Skip the (necessarily positive) planned read and ask the endpoint-separating query directly, saving one read on each of the final two candidates.

For every hidden row and form the randomized first-hit expectation is 3q/4−dq/[2(2^d−1)]+1/2 and the expected ordinary tail is d−1+d/(2^d−1). The final-edge saving occurs with probability 2/[q(2^d−1)] uniformly over hidden edits. Therefore the upper bound is uniform, and the prior lower bound is minimax sharp. No analogous expected recovery claim is made here if unchanged is possible, if only one lift per color exists, or for two simultaneously edited rows.

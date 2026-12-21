# Two cap-two shores reduce the stride certificate to one odd driver

[Nemenyi's local cap-two certificate](https://github.com/eliottcassidy2000/math/blob/d532e9753e5200bbc9da1cb8f166d2b920b3d02d/research/nemenyi-gilbreath-cap-two-decimated-ending-adaptive-certificate.md) gives a binary future after the first odd driver, but correctly keeps the entering height at 77 when only the **old** slice has a local cap. [Weil's joint height box](https://github.com/eliottcassidy2000/math/blob/2288117dc3747757b4a7a27c1bca418c5e9fcfe7/research/weil-gilbreath-joint-height-decimated-ending-82-tail.md) prices the extra entering-height reads. If the cap-two theorem is supplied for **both** shores, there is a much shorter parity bank.

## Local theorem

At depth R suppose the old ancestry slice is capped by two all the way to the target, and the incoming cell at depth R is also at most two. Old folds before the first odd driver keep the incoming value at most two. Any observed odd driver is exactly one. Its old row-R window contains a strict entry 1; all subsequent driver windows on this edge contain the same mark, so the extreme-shelter theorem makes them binary. The first observed 1 takes every incoming value 0,1,2 into 0,1. Once there the future binary drivers preserve safety. It is enough to observe **one** odd driver, however many earlier driver bits have been skipped. If the incoming height is independently known to be 1, even the first odd driver read is unnecessary: all even drivers before binary entry are 0 or 2 and both fix 1. None of this charges the measurement of the old slice or of the entering cap.

## Exact million-gap replay

Use the published prefix from 3 through 16,290,089 (1,048,576 half-gaps). Recomputed the **global** row-144 maximum as 2. Global here means that this one finite fact implies both hypotheses for every endpoint in the prefix; no binary row at depth 146 has to be supplied.

With p_j indexed from p_0=3, b_j=(p_j−1)/2 mod 2, the a-th backward stride-power difference (stride S a power of two) gives parity at depth aS−1 on endpoint j. Only count depths ≥144. For fixed K use the K prime-ending labels j,j−S,…,j−(K−1)S. Stop adaptively on the first usable odd result. Minimum K for all eligible endpoints with that stride:
```
stride S    fixed K   earliest eligible j   adaptive mean (rounded)
1           163       162                   147.0004
2           96        190                   75.0047
4           56        220                   39.0043
8           39        304                   21.0017
16          30        464                   12.0020
32          26        800                   7.0042
64          24        1472                  4.9987
128         20        2432                  3.9959
256         20        4864                  2.9975
512         21        10240                 3.0008
1024        20        19456                 2.9972
2048        22        43008                 3.0002
```
Stride 128 is the shortest lookback among the 20-read banks in this tested panel. Tight endpoint: j=104317, p_j=1,360,789. The 17 usable drivers for a=2,…,18 are all even and a=19 is odd, checked separately by direct submask summation. Failure with 19 labels does not mean the wall fails, only this stride and sufficient test. Direct absolute differences from prime 2 verify the first 2,432 appended half-gaps (j=0,…,2431), closing the rest for stride 128. No assertion here about a shorter bank with multiple lanes or a larger tested stride, robustness to prime-ending errors, or renewal of cap two on new prime ranges.

Replay: sieve to the stated final prime; recompute the integer half-gap row in-place through 144. For each stride separately initialize a byte array b, then for each a update it from right to left by b[j] ^= b[j−S]. At aS−1≥144 record the first a+1 with b[j]=1. The first K for which all j≥(K−1)S and j<1,048,576 have recorded a hit is the fixed cutoff. Average first-hit K only over that fixed cutoff's eligible endpoints. For the early wall use full prime gaps starting with 1 and check the leftmost value at each absolute-difference row.

[Zeckendorf–Ferrers](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md) supplies the marked-carry analogy: the first interior mark changes the available future states. The [future-observer metric](https://github.com/eliottcassidy2000/math/blob/fdaeb1e05e910c28427985a21ef6a1d19e0ede51/05-knowledge/results/session172_memory_dynamics_20261103/observers/NOTE.md) warns against conflating a one-event future observer with a height bound at its entry. [Magic-square sign packets](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/research/magic_square_character_packets_and_arithmetic_tensor_transfer_20261213.md) distinguish a real size premise from a finite character read; this is exactly why the 20 read count is conditional on the two-shore cap. Deriving a corresponding two-sided integer cap from coarse ancestral measurements, endpoint by endpoint, remains the arithmetic obstacle.

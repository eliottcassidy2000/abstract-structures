# Every cap-two image and its fiber under an arbitrary binary moving boundary

The [constant-one image language](https://github.com/eliottcassidy2000/math/blob/39b24ba0866ead840237cfba0e186d4184fdb1a7/research/riemann-gilbreath-cap-two-all-iterate-image-language.md) and the [sharp first eligible pulse](https://github.com/eliottcassidy2000/abstract-structures/blob/264f349a9ef887acbadad459ee9d20f0943c1052/abstract-concepts/gilbreath-moving-sparse-first-eligible-pulse-sharp.md) fit one exact fiber rule. Let b(1),b(2),… be any binary moving boundary, y_j(t)=|y_j(t−1)−y_(j−1)(t)|, and take all initial words in {0,1,2}^n. Use zero-based moving addresses.

## Image and number of lifts

At time t, fix the final parity word p. Its predecessor parity word at time 0 is unique by reversing the within-time binary sweep. Let m be the number of zeros in that initial parity word. Call j eligible if
1. the final parities at addresses max(0,j−t),…,j are all zero, and
2. if t>j, all boundary entries from time j+1 through t are zero.

If r addresses are eligible, then the image over p consists of exactly **2^r** words. Place a 2 arbitrarily at any subset of eligible addresses and leave all other coordinates equal to the binary word p. Each of those integer output words has exactly **2^(m−r)** initial lifts.

To see this, a height 2 requires its own parity history p_j(0..t) to be zero: if the hot parent is vertical, use induction at that coordinate; if from the neighboring coordinate, the neighbor's zero history and the present zero force the whole current history to be zero by backward XOR. Repeatedly taking temporal differences shows that such a history forces the two tests above. Conversely, for t<=j the inverse sweep after s steps at address j only uses final addresses j−s through j. If t>j and the boundary vanishes from j+1 through t, the all-zero prefix stays zero when reversed down to time j. For the remaining j reverse steps the older boundary cannot reach address j. Thus the two tests are also sufficient for a zero parity history.

For fixed parity, write each height as parity plus twice a hot bit. The hot circuit is linear over F2: when both parent parities are zero it takes XOR of their hot bits, and otherwise the outgoing hot bit is zero. Its input has m free bits. For each eligible j the coefficient of its own input hot bit is one: make all earlier input heights binary, so their feeder is then literally zero on this coordinate throughout the trace. No output depends on an input to its right. The r eligible rows therefore form a rank-r triangular submatrix, while ineligible rows vanish. This proves both independent realization and the exact fiber size.

## A closed late-time count

For t>=n, let ell be the last time <=t with a boundary one, capped at n, or zero if there was none. In this range the total number of distinct integer images is
```
2^n + (n−ell)·2^(n−ell−1).
```
The extra term is zero if ell=n. In fact if the final parity starts with z consecutive zeros, exactly max(0,z−ell) of those addresses are eligible, and no other address is. Sum 2^max(0,z−ell) over the parity words: there are 2^(n−z−1) with z<n and one with z=n. In particular, the entire hot part of the image at late times depends only on the *last pulse time*, not the number of earlier pulses. The individual lift counts still depend on the reversed initial parity.

Verified against literal deduplicated replays with multiplicities: all 64 six-step boundary words, widths 1–5, all times 0–6, and 62,496 reachable word comparisons. This is an exact synthetic or conditioned-boundary law for cap two, not a claim that a true prime strip enters that cap.

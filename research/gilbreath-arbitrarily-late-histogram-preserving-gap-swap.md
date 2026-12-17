# A four-state pump gives arbitrarily late Gilbreath wall failures with the gap histogram fixed

The [inverse shock census](https://github.com/eliottcassidy2000/math/blob/427f32e3b36f5558800c1b508a826d899a39ae96/research/gilbreath-leading-wall-all-positive-mod4-single-gap-shocks-through-997.md), [delay-three example](https://github.com/eliottcassidy2000/math/blob/da1df2bbd0b42eb98006a4c84bb2d8557e6f38ca/research/gilbreath-reset-multiset-obstruction-versus-ordered-fold.md), and [exact gap-histogram swap on a prime prefix](https://github.com/eliottcassidy2000/abstract-structures/blob/efc149e204bfc7498308821db00e50d272a909b2/concepts/exact-vs-noisy-traces/gilbreath-leading-wall-gap-swap-histogram-obstruction.md) leave a natural question: can fixed small gaps and complete histogram data bound the delay for synthetic controls? No.

For every k≥0 put t=4k+1. Start the label sequence at 2,3, and take the following half-gaps among its odd labels:

    W_t = (1,2,2,4, 1^t, 4,1,4).
    V_t = (1,2,4,4, 1^t, 4,1,2).

These are a single swap of the third half-gap with the last. Both tapes have ordinary gaps at most 8, the same endpoints, the same entire integer gap histogram, and equal labels at every address modulo 4. All ordinary leading wall entries of W_t equal one after the initial label. On V_t the first changed append still gives one; the first failure is three at the 4 after the run of ones, precisely **t+2=4k+3** appends after the first changed append. In particular these delays are unbounded and none is dyadic.

## Exact proof

For a half-gap tape, its right edge e after appending x is updated to F_x(e) by starting at x and repeatedly taking the absolute difference with the entries of e, retaining the initial x as well. Once an ordinary leading entry is one, its next value is |1−2u| where u is the latest half-gap apex, so u=0,1 is precisely ordinary success. This starts at the prefix (2,3).

The half-gap edges after the initial (1,2,2,4) and (1,2,4,4) are respectively (4,2,2,1) and (4,0,2,1). The apex has been binary at every step. After k'≥1 successive ones each edge is of the form (1,0^(k'−1),3,S). One more 1 adds a zero to the prefix and replaces the three-entry tail S by the successive absolute differences starting from 3 with those entries. The two tails cycle with period four:

| k' mod 4 | W-tail | V-tail |
|---:|---|---|
| 1 | (1,1,0) | (3,1,0) |
| 2 | (2,1,1) | (0,1,1) |
| 3 | (1,0,1) | (3,2,1) |
| 0 | (2,2,1) | (0,2,1) |

So neither wall fails during the pump. At t≡1 mod 4 append the probe 4. The initial 1, zeros, and 3 yield edge prefix (4,3^t,0). The two tails then give (1,0,0) versus (3,2,2). Thus the W-apex is zero and the V-apex is two, giving the claimed ordinary heights.

For the two gap-histogram balancing steps in W, append 1 to (4,3^t,0,1,0,0). Starting just after the initial new entries 1,3, the block of t threes writes (0,3)^((t−1)/2),0 and the remaining driver list writes 0,1,1,1, so the apex is one. Append 4: after the initial 4,3,0, each four symbols (0,3,0,3) return the running value to zero, since (t−1)/2 is even. The remaining tail (0,0,1,1,1) ends at one. This proves the baseline through the common endpoint.

At the penultimate good edge before the probe, in ordinary units the V-driver list after the current label is (2,0^(t−1),6,6,2,0,1). The formal reset cap permits next gap 18, even though the actual gap 8 fails: the second 6 has only suffix budget 4. The large delay therefore does not reflect a growing gap, a growing cap, or choosing a larger disturbance. It comes from an exact recurrent tail carried behind the growing quiet prefix.

These are synthetic increasing odd labels, not prime tapes. The result rules out a universal delay bound based on these coarse invariants alone, not a theorem about the prime wall.

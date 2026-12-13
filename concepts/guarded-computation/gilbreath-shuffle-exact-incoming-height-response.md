# Exact dependence on starting height in the fixed-count 2/3 shuffle

The [fixed-count curvature expansion](https://github.com/eliottcassidy2000/math/commit/845ac418b7ef6de0d0a45a1a9b262cabd017008e) concerns the common limiting output probability. The [exact synchronization census](https://github.com/eliottcassidy2000/abstract-structures/commit/8a70e6218dab46c9c290138a5e7aceb69c1cd47a) also gives the exact difference between starting-height probabilities, without any asymptotic approximation. Use m≥1 twos and h threes, each amplitude word equally likely, and compare initial heights b and b+2 for b=0 or 1. If S_b is the number of words that do not merge that starting rail, then
```
 Pr(binary | start b) − Pr(binary | start b+2)
      = (−1)^(m+h) S_b / binom(m+h,h);
 S_b = [z^(h−b)] (1−z)^(-1) (1−z²)^(-m).
```
A negative coefficient index is interpreted as zero. The same absolute difference is the total variation between the two final height laws, since the output parity is fixed and there are only two output heights on its rail.

Indeed if merged, the two starting heights give the same contribution. On a surviving pair, every driver reverses their order: a three reflects all of [0,3], and a two can only act on the surviving midpoint 1, where it exchanges heights 0 and 2. The upper and lower images therefore swap order every tick. At the end only the smaller value of the two is binary, proving the signed count. For the generating function every interior run of threes is even, the initial run has parity b, and the final run of threes is unrestricted. There are m−1 interior runs and one initial run, giving the displayed factors.

As a result the inverse-power correction to the common binary probability and the effect of the transported incoming mark are distinct. For balanced counts the latter is exponentially small with the fixed-count rate, yet its sign and exact size are completely determined. This is a shuffle benchmark, not a prime chronology law.

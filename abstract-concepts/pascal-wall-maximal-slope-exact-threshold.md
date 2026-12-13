# Exactly when the cooling slope reaches width plus gap budget

Combine [the minimum-cycle cooling formula](https://github.com/eliottcassidy2000/math/commit/e1829b2aa870fa187ae2434d356561aad6490a32) with [the Pascal packet construction](https://github.com/eliottcassidy2000/abstract-structures/commit/37d4c95edf171cf63716c24f2239c0bc2aa9003e). Write g for one plus the allowed longest zero run of the binary wall, d for strip width, and P for the least power of two at least d. Then the worst asymptotic cooling coefficient is
```
Λ(d,g) = d+g−1     if and only if     d+g−1 ≥ P.
```
Below the threshold there is also the uniform bound Λ(d,g) ≤ max(d+g−2, d−1+g/2).

**Gap test and equality.** The cycle formula takes the largest driver mean spacing over ranks j=0,…,d−1, where the wall is obtained by applying the filter with marks at submasks of j. Each periodic driver impulse at t contributes to the wall only in [t,t+j]. Hence successive driver impulses are at distance at most j+g: a larger distance creates at least g consecutive zero wall ticks. Reaching the universal mean d+g−1 requires j=d−1 and *every* spacing equal to j+g in an optimal cycle. Then the packets never overlap. Their exterior zero gaps meet the budget exactly; feasibility is therefore equivalent to the same budget on internal zeros of one Pascal packet. This necessity uses the attained finite-cycle maximum even though the original wall need not be periodic.

**Read the condition from the binary row.** For a set bit a of j, the jump to the next submask when that bit turns on from a carried lower suffix is 2^a−(j mod 2^a). These jumps are nondecreasing across set-bit positions: if b>a are consecutive set bits, the difference of their jumps is 2^b−2^(a+1)≥0. For j=d−1>0 the largest is P−j, at the highest set bit. Thus g≥P−j is precisely the packet condition. For d=1 the kernel is just {0}, and the threshold holds automatically.

**Strict-side bound.** For j=d−1 below the threshold, no driver impulse can have both its preceding and its following spacing >j. In that case no neighboring packet overlaps its own, leaving its forbidden internal zero run untouched. Among cyclic spacings at most half can therefore exceed j. Their mean is at most (j+(j+g))/2=j+g/2. Any smaller rank has mean at most d+g−2. For example d=6 reaches the full slope first at g=3; the bound rules out slope 7 at g=2 without a transfer enumeration. At d=9 the first full slope is 16, at g=8. The strict-side estimate need not itself be sharp.

**Width census.** At a fixed g, in the width octave 2^(k−1)<d≤2^k exactly the last min(g,2^(k−1)) widths attain the full slope. Through 2^m there are exactly 1+Σ_(k=1)^m min(g,2^(k−1)) such widths, so their density is zero for every fixed g. The simultaneous [interior-hole pairing bound](https://github.com/eliottcassidy2000/abstract-structures/commit/34ab4eea1704c6cc865d68d18425f9c976fb4cc9) gives sharper rates below the threshold; the binary computation here turns its row criterion into a closed condition and census.

This prices the worst permitted binary wall; it supplies neither an actual binary prime wall nor a gap bound for its pulses.

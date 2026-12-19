# Matched dyadic width and sparse pulse spacing give exact cap cooling

Combine the [admissible kink producing a dyadic pulse clock](https://github.com/eliottcassidy2000/abstract-structures/blob/023128cdec3bfc9593c64aac50a5188945a35983/abstract-concepts/gilbreath-admissible-dyadic-pulse-clock-one-kink.md) and the [first eligible pulse lemma](https://github.com/eliottcassidy2000/abstract-structures/blob/264f349a9ef887acbadad459ee9d20f0943c1052/abstract-concepts/gilbreath-moving-sparse-first-eligible-pulse-sharp.md). This is a different control from the constant-one word and from optimizing over all fixed words.

Let the moving strip have width q, where q>=2 is a power of two. Let its binary boundary be 1 precisely at times q,2q,3q,…, and start all heights in [0,H] for H>=2. The **exact** worst time for the entire moving strip to be binary is **q(H−1)**. The two extremizing binary feeders use opposite phases depending on the parity of H. This is an exact *integer* upper bound, not just a statement for binary feeders.

## Upper bound

On any width-q strip capped at M>=2, the first boundary pulse at or after q steps erases M simultaneously on every address. Restart the clock after each such pulse, at times q,2q,…, and lower the height cap by one each time. This includes all nonbinary entrances.

## Short exact lower witness

Make the first q−1 old slots binary; they remain so. Write x(t) for the bit they feed into the last slot, starting at t=1. On a circle of period 2q, put D=1+E^{-1}. For this feeder the boundary is D^(q−1)x. Conversely, any period-2q bit word with that boundary lifts to a binary feeder: use the successive differences as its earlier slots, including their initial bits at t=0. Now
```
D^(q−1) = 1 + E^(−1) + ... + E^(−(q−1))
```
over F2, so each test is the XOR of the q consecutive bits ending there.

Use either of these two period-2q words:
```
A: ones at q and q+1
B: ones at 1 and 2q
```
For both words exactly one marked bit is in the length-q trailing window when t=q or 2q; elsewhere the window contains both or neither. Hence both produce exactly the prescribed sparse boundary. Put H at the last slot. It needs k=H−1 feeder ones. If k is odd, word A gives its kth one at kq. If k is even, word B does. The last slot really is hot before that time. Starting it at H−2 instead gives a matching-parity edge that coalesces at the same time.

The cases q=2 and q=4 were also checked by literal enumeration of 90,068 entrances, across caps 2 through 12; both parity witnesses were checked by their difference identity through q=16. The calculation prescribes the moving boundary **after the external boundary is binary and aligned**. In a realized prime-offset word the initial launch cells and the phase of the first sparse pulse must be checked first. It cannot place a synchronized block after a particular anchored prime-2 state, and it proves no earlier apex cold retroactively.

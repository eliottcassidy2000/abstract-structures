# All higher entrance caps: exact warmup plus the unique cooling core

Start with the [unique optimal two-amplitude cooling word](https://github.com/eliottcassidy2000/abstract-structures/blob/563e3237983674d8df9ae14411af3b49c22002c6/abstract-concepts/gilbreath-shortest-two-amplitude-cooling-christoffel.md) and the [guarded donor pairs](https://github.com/eliottcassidy2000/abstract-structures/blob/946e14752fdb824ed1234ccaed93af7c4569387c/abstract-concepts/gilbreath-ordered-donor-pairs-and-cooling-cost.md). The old construction warmed down to the larger amplitude. The exact optimal switch is later in height: the winning core already handles a strictly larger entrance interval.

Let a>b be positive integers, g=gcd(a,b), and A=a/g, B=b/g. For a real entrance cap H≥a put N=ceil(H/g), L=A+B−1, and
```
t = max(0, ceil((N−L)/A)).
```
Then the shortest word on amplitudes a,b sending [0,H] into [0,g] has length
```
t + A+B−2.
```
Every shortest word has exactly t warmup letters followed by the unique sorted-multiples core. The eligible warmup words are exactly those with j copies of a and t−j copies of b such that jA+(t−j)B≥N−L. In particular the **number** of optimal schedules is the sum of binomial(t,j) over this same condition. At t=0 there is just the core.

## Why the core has extra reach

Work in units of g. We prove the Euclidean core sends [0,A+B−1] to [0,1]. If B=1 it consists of A−1 unit folds, proving the claim. Otherwise put A=qB+r with 0<r<B. The opening q folds by B map the extended entrance interval onto [0,B+r−1], just as repeated subtraction until reflection predicts. The usual macro A followed by q copies of B realizes the fold by r on this **extended** cap, not only on [0,B]: after the initial reflection and q−1 subtractions the height is B+r−x≥1, so the last fold gives |r−x|. All macro entrance heights stay in [0,B+r−1] because the recursive amplitudes B,r are both within it. Apply induction to the core for the pair B,r. This proves the extra reach.

In the same induction, the single input A+B gives output 2: after the q opening B folds it becomes B+r, and the macro identity still holds at that endpoint (the nonnegative intermediate becomes zero). The base case B=1 gives 2 directly. The core therefore has exact real uniform reach A+B−1: on the last unit segment it is affine, ends at 2, and cannot stay below 1 on any initial part of that segment past A+B−1.

## Exact warmup and necessity

All scaled folds have integer breakpoints and slopes ±1 between breakpoints. A word which caps every point of [0,H/g] by 1 also caps [0,N]: when H/g is nonintegral, the only way for the next integer endpoint to exceed 1 would be an immediate rise from 1 at the preceding integer. Thus one may use the integer entrance cap N in the optimization.

If a current whole-interval cap M is above L, it is at least A+B. Any first fold c∈{A,B} sends [0,M] to [0,max(c,M−c)]. It cannot lower M by more than A, and its new cap is always at least A. In particular, when it first reaches L or less, the remaining interval still contains [0,A]. The previous signed-residue lower bound now forces A+B−2 further folds. At least t earlier folds are needed to reach the switch, so an optimal word crosses it after exactly t folds and must then use the unique core.

Before the final warmup step the cap is still above L, so while it stays there its cap update is subtraction. At the final step the switch is reached iff the sum removed is ≥N−L, since max(c,M−c)≤L exactly then. Every proper prefix is too short to switch, because (t−1)A<N−L. This gives the stated exact count, and the all-A warmup always attains it.

Example: with amplitudes 8 and 3, the nine-tick core works for an entrance cap of 10, not just 8. With cap 13, both a 3-warmup and an 8-warmup followed by the core are optimal; with cap 14 only the 8-warmup works, although the shortest length is still ten. The result counts ordered certificates allowed by their entrance cap, not actual occurrences on a prime diagonal.

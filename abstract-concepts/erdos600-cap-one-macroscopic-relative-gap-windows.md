# Erdős #600: macroscopic windows of relative gaps at the first cap

**Start from the atlas and source proof.** The [Farey odd-link card](farey-odd-link-parity-two-fano-registers.md) separates valid local choices from global collisions. The [variable-size clone proof](https://github.com/eliottcassidy2000/math/blob/efb8d947a64ca4b0e9c916f1e748eed370893bf6) handles collisions at general fixed book cap; the [relative bad-order clock](https://github.com/eliottcassidy2000/math/blob/4d75dacde56b33339fc41042a014f9552db8b34d/05-knowledge/results/euler_erdos600_relative_gap_bad_clock_20261212.md) pays quadratic relative step loss and accordingly uses windows of sublinear width. At the first cap there are no clone collisions. Counting the surplus edges between both chosen twins cancels that quadratic loss.

**Result.** Let f(n)=(e(n,2)−1)/n² and η(n)=(e(n,3)−e(n,2))/(e(n,2)−1). For every fixed 1<λ<2, every arithmetic progression, every ε>0 and every A>0, there are arbitrarily large N for which **every** n of that progression in [N, λN] satisfies
```
η(n) > A / [log n · (log log n)^(1+ε)].
```
In particular the first adjacent-threshold ratio, *if* it tends to one, cannot have a uniform remainder of this order. This still does not settle either part of [Erdős #600](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/600.lean). The first transition is from the extremum with at most one page to the extremum with at most two pages. The more general clone theorem covers every fixed cap, but the stronger cancellation below is for this first transition.

## Collision-free finite inequality

Take an extremal n-vertex graph G with every edge on exactly one triangle and m=e(n,2)−1 edges. Choose a uniform d-subset, and add one independent twin for each chosen vertex. An old edge has one triangle tip. Every lift of the edge therefore has either one or two tips according as that tip's fiber is single or doubled. There are no unsupported edges and no excess books, even for d=n.

The edge count multiplies by (1+Iᵤ)(1+Iᵥ) above an edge uv. Hence the expected new count is exactly
```
m · [1 + 2d/n + d(d−1)/(n(n−1))].
```
Putting n'=n+d, comparison with the optimum of cap two now gives
```
f(n') [1+η(n')] ≥ f(n) · [1 − d(n−d)/((n−1)(n+d)²)].
```
In particular the loss is at most 1/(8(n−1)), for **all** 0≤d≤n: 8d(n−d)≤(n+d)² is the square (n−3d)²≥0. It is zero at an exact doubling. Integer algebra was independently checked over 125,745 pairs (n,d) through n=500; the displayed computation is the proof.

## Multiplicative bad-order clock

For any sequence nᵢ tending to infinity with 1+κ≤nᵢ₊₁/nᵢ≤2 for fixed κ>0, the clone losses are summable. If Σᵢη(nᵢ) were finite too, the positive product lower bound from the preceding inequality would keep f(nᵢ) bounded away from zero. That contradicts the Ruzsa–Szemerédi theorem (see [the original source citation and the cap-one statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/600.lean#L32-L75)). Thus Σᵢη(nᵢ) diverges along **every** such chain.

If each sufficiently late window [N,λN] contained a bad n in the desired progression with η(n) at most the asserted bound, start at a large bad nᵢ and next take a bad nᵢ₊₁ in the window beginning at ⌈(1+κ)nᵢ⌉, choosing 1+κ<2/λ. This produces the required chain. But log nᵢ grows linearly in i, and the bad bounds are summable by the test for Σ 1/(i(log i)^(1+ε)). Contradiction.

**Absolute corollary.** The [Behrend conversion in the clone proof](https://github.com/eliottcassidy2000/math/blob/4d75dacde56b33339fc41042a014f9552db8b34d/05-knowledge/results/riemann_erdos600_all_caps_progressions_behrend_gap_20261212.md) gives m≥n² exp(−c√log n) for any c>2√(2 log 2), eventually. Absorb the displayed logarithmic divisor by taking any C>c. Thus for every C>2√(2 log 2) there are entire arbitrarily late windows [N,λN] on which the chosen progression has e(n,3)−e(n,2)≥n² exp(−C√log n). This is stronger than an isolated subsequence at the first cap, but is **not a liminf bound**. The remaining obstruction is to forbid sparse bad orders, not just a multiplicatively dense chain of them.

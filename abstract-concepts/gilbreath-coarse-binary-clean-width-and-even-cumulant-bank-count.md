# Binary single-high: optimal clean width and the even noncrossing-cumulant law at distance two

**Proved for the complete latent binary target.** K ambiguous positions, trusted span, T even nonzero color transitions, physical ground G with its two endpoint lifts. Distinct paid intervals correspond to edges on the K boundary vertices, with parallel copies only incident to G. The exact low-fault counts are T/2 at distance one and T at distance two (T>=4). Here we count and optimize the physical banks, in contrast with the full-location [width theorem](https://github.com/eliottcassidy2000/math/blob/98a9015d5bda500871d61a6921d348a2108f4126/research/nemenyi-gilbreath-coarse-single-high-clean-exact-width.md) and [distance-two cumulants](https://github.com/eliottcassidy2000/math/blob/b67d248582daf8965cd79ca5b2f6c223b593c625/research/hardy-gilbreath-coarse-single-high-distance-two-bank-cumulants.md).

## Clean width

At optimum T/2 each transition has degree one, and every edge has both endpoints transition vertices. Conversely any perfect matching of the T transition boundaries works, because a pair of opposite-color slots cuts an odd number of transitions, and an odd-side cut cannot be a union of matched pairs. Thus there are (T−1)!! optimal physical banks if G is neutral and 2(T−1)!! if G is transitional (both lifts of its unique incident edge).

Let the named nonground transition coordinates be x_1<...<x_m in (0,K). For neutral G, the bottleneck width is max_j(x_(2j)−x_(2j−1)). Consecutive pair matching realizes it. To prove necessity, take a matching of bottleneck W. If x_2 is not paired to x_1, uncross the two pairs containing x_1 and x_2: match x_1 to x_2 and their two former partners to each other, without increasing the maximum line distance. Induct.

When G is a transition, m=T−1 odd. The optimum is the minimum of these two bottlenecks:
- pair G to x_1 with length x_1, and match x_2,x_3; x_4,x_5; ... consecutively;
- pair G to x_m with length K−x_m, and match x_1,x_2; x_3,x_4; ... consecutively.
Indeed if G's partner x_j uses the left lift, replace it by x_1. If x_1 was paired to x_l, then |x_j−x_l| <= max(x_j, x_l−x_1); all widths remain bounded by the original bottleneck. Reflect for the right lift, then apply the consecutive matching lemma. This includes T=2, with empty maximum interpreted as zero. The physical width therefore depends on run lengths, not just T.

## Distance two: even-block criterion

Every count-optimal bank at T>=4 is 2-regular on transition boundaries and has no other endpoint, by the degree sum. Thus it is a union of simple cycles, and at most one double edge involving G. Every cut has even cardinality; the only failure is an opposite-color cut of size zero. Since opposite-color cuts select exactly odd contiguous blocks of transition vertices, validity is equivalent to the absence of an odd contiguous block that is a union of cycle components.

Let π be the component partition and NC(π) its least noncrossing coarsening. The failure condition is equivalent to NC(π) having an odd block:
- a closed contiguous block and its complement form a noncrossing coarsening of π. Thus the closed block is a union of NC(π)-blocks; if odd, some such block is odd.
- Conversely choose an odd NC(π)-block whose linear hull contains no strictly nested odd block (choose a minimal such hull). By noncrossing, every point in the hull not in that block belongs to a complete block contained there. All these nested blocks are even by minimality, so its hull is an odd closed contiguous block. It is proper, since T is even.
This is only evenness of noncrossing hull blocks, not connectedness of the entire hull.

Use the same moment series as the full-word distance-two census: Σ m_n(u)t^n/n! = exp(u t²/2 + Σ_(l>=3)t^l/(2l)), u²=0. Then M(x,u)=Σ m_n(u)x^n, and C determined by M=1+C(xM,u) enumerate irreducible noncrossing hull blocks. Retain **only even cumulants**, and define B by
B(x,u)=1+Σ_(j>=1)c_(2j)(u) (xB(x,u))^(2j).
Grouping by NC hull proves that b_T(u)=[x^T]B counts precisely the valid binary banks before physical lifting.

When ground is neutral there is no possible parallel cycle and the count is b_T(0). When G is transitional there are four lifts of the two simple incident edges, or one lift of the double cycle. Rotation makes 2/T of configurations with one marked pair place G on that pair. Exact count = 4b_T(0)+(2/T)[u]b_T(u). For T=2 use the separate high-fault formula at d=2.

| T | neutral G | transitional G |
|---|---:|---:|
| 4 | 3 | 12 |
| 6 | 67 | 283 |
| 8 | 3411 | 14117 |
| 10 | 281589 | 1157247 |
| 12 | 34521996 | 141198627 |
| 14 | 5884985157 | 23989929908 |

Direct enumeration of every abstract 2-regular bank (including all physical ground lifts) checks T=4,6,8: total banks neutral/transitional are 3/12,70/295,3507/14518; valid counts exactly those above. The first divergence from the full-location decoder is already T=6 with two cycles of length three whose noncrossing hull merges them to one even block; conversely noncrossing separated odd hulls still fail. Larger T admits disconnected even NC hulls as well.

## Historical lenses

- [July binary-form entropy correction](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/class-number-is-arithmetic-entropy-hidden-binary-forms-and-why-7-is-rigid-boxeph-S217.md) retracts the claim that rational primes see oriented class numbers: inverse classes identify. Here the target is only the binary color, not all latent locations; a matching is sufficient even when it loses location.
- [August Hadamard multi-toggle oriented minor](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/hadamard-multitoggle-oriented-minor-sidecar-20260815.md) distinguishes a pair sign quotient from a genuine higher oriented response. Here the degree-two shadow misses odd closed hulls; their parity is the additional complete invariant in this model.
- [September exceptional quartic seminormalization](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/jc2-exceptional-quartic-seminormalization-conductor-fibre-quartic_niche-20260903.md) obtains actual reduced conductor fibres and separates their value equalizer from contact order. It suggests distinguishing the cycle component partition, its noncrossing hull, and the target color parity rather than assuming component count captures all observables.

This is a latent observer result; no transfer to infinite Gilbreath or all consecutive-prime windows is claimed.

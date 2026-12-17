# Alternating half-gap bits have a sharp squared-gap budget

The [span frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/9a4395e68d62897b584fbe25c68846c00c4f1a84/abstract-concepts/half-gap-wheel-defect-frontier-four-state-lap-transfer.md) tracks the sum of the gaps, not the sum of their squares. To connect the [empty-window identity and Erdős 233](https://github.com/eliottcassidy2000/math/blob/a7fac048a36055720c40acf086733f837bc9bedf/research/fermat-hardy-littlewood-root-bank-nerve-ternary-helly-and-prime-voids.md) with the [genuine alternating-run census](https://github.com/eliottcassidy2000/math/blob/996e653c43d9a900314d870e4a216aad47088279/research/littlewood-gilbreath-alternating-half-gap-census-through-billion.md), track Q=∑g_i² for the ordinary gaps. For 2n alternating half-gap bits on wheel 210 we have the exact finite inequality
`5Q ≥ 548n−1600,`
with a sharp asymptotic slope 548/5 per pair of gaps. On wheel 2310 the corresponding certificate is
`157Q ≥ 20612n−234752.`
The slope 20612/157 is also attained. The bounds apply to any prime strip above the largest wheel prime; attaining the slopes is only asserted on wheel integers.

## The pair-energy graph and its certificate

For the phase 2,0,2,0,… of the ordinary gaps modulo four, take one state per unit residue of W. For units a,b, let g_r(a,b) be the least positive gap from a to b modulo W with residue r modulo four. Then set
`C(a,b)=min_t (g_2(a,t)²+g_0(t,b)²)`,
where t ranges over the units. The reverse phase has the same bounds by reversing and negating. Every paired step of a genuine strip has energy at least its C entry. One can check the entire result with integer shortest paths: for (u,v) respectively (548,5) or (20612,157), put edge cost vC−u and start all distances h at zero. After |units| Bellman updates verify
`vC(a,b)−u+h(a)−h(b)≥0`.
The resulting h-ranges are exactly 1600 and 234752. The nonnegative reduced costs telescope to give the two stated inequalities. Find a directed cycle in the graph of zero reduced-cost arcs; retaining a minimizing t on each yields a realized wheel loop. The computations require neither primality beyond the given wheel nor an asymptotic counting input.

* W=210: the tight cycle starts at residue 23 and has the gap list (6,8,6,4,6,8,10,8,10,8,6,4,6,8,10,8,10,8,6,4,6,8,6,4,6,12,2,12,6,4). It winds once; S=210,Q=1644,n=15. In particular the known minimum span slope and the minimum squared-gap slope can be attained together. Another minimum-span cycle in the same wheel has Q=2348, so span optimality does not force energy optimality.
* W=2310: the tight-arc scan gives a cycle from residue 13 with 157 pairs, S=2310,Q=20612. It again attains both independent slope bounds. The steps can be recovered by the following replay: set h=0, update h(b)←min_a[h(a)+vC(a,b)−u] simultaneously |units| times, and follow directed zero-reduced-cost arcs until a cycle is recovered, ordering states by their least nonnegative residues. Since h includes the all-zero initialization, one may also retain h(b) at each pass.

## Finite-versus-prime comparison

For W=210 and n=1,…,15, the exact minimum energies from ordinary min-plus powers of C (free start and end) are
`20,40,140,192,292,344,492,656,692,824,956,1008,1172,1272,1324`.
For Littlewood's shortest genuine 24-gap strip (start 131,334,977 and span 356), trial division recovers Q=10,176 and largest gap 56. For the longest recorded 29-gap alternating strip, the full energy is 20,744 with a largest gap of 78, also checked by trial division. Such short records are well above the wheel floors, not evidence of asymptotic realization. The empty-window sum in Erdős's comparison is (Q−S)/2 under the same integer window convention. An upper bound for that moment can be compared to these energy floors; the present direction only provides a necessary lower bound and not the upper bound, a guarantee of binary cooling, or a solution of Gilbreath.

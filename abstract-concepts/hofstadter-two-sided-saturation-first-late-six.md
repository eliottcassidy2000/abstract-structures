# Two-sided saturation read for a first late Hofstadter six

The [marked-parent atlas](gauss-stopped-parent-drift-sparse-jump-cost.md) keeps predecessor addresses and jumps separate. A high row Q(t)=t−e with predecessor address δ=t−Q(t−1) gives the backward read Q(t−2)≤e+Q(δ). Use it along with both adjacent rollback rows, not just one upper bound.

For a first Q(n)=6 after index 11, the [finite stencil plus backward bound](https://github.com/eliottcassidy2000/math/commit/ba7b66a1956b1cf9fe2dd9e6182a4fad3fda3eb0) leaves only ordered addresses (8,2) and Q(n−3)=8. It forces exact saturations at n−9, n−5 and n−2 as well as an earlier Q(c)=7 with Q(c+1)≥19. It allows prior sevens; this differs from prohibiting a six as the first late output ≤7. This is a necessary event packet, not a proof that six never returns or that seven is omitted.

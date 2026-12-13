# Exact chronology charge for swapping two driver heights

The [chronology shelf](https://github.com/eliottcassidy2000/math/blob/daaac00321b7b012efc346bb55e9633d86ff6983/research/hadamard_gilbreath_chronology_balls_20261213.md) fixes the hot order and moves ones across it. For two arbitrary nonnegative drivers a≤b the local exchange has an exact signed cost. Put F_c(x)=|x−c|. For x≥0,
```
F_b(F_a(x))−F_a(F_b(x)) = 2 max(0,min(x,a,b−x,b−a)).
```
Thus order is locally irrelevant exactly for x=0, x≥b, or a=0 or a=b. Otherwise the smaller-then-larger order gives the greater height, with worst local gap 2 min(a,b−a). Both heights retain the same parity. This specializes to the two-unit cold/hot swap, but the cap can be larger for hot/hot swaps.

Proof: at x≥b the two outcomes are identical. At x≤a their difference is (b−a+x)−|b−a−x|, and at a≤x≤b it is (a+b−x)−|b−a−x|. The two pieces are 2 min(x,b−a) and 2 min(a,b−x), respectively. Their maximum is reached at x=a.

A common suffix is nonexpansive, so the same expression bounds the final change in magnitude. Its sign need not survive: if the two local outcomes are u<v, a subsequent driver c≥v reverses their ordering without shortening their gap. Balanced parity still controls the exact eventual equality: the [integral shelf test](https://github.com/eliottcassidy2000/abstract-structures/commit/27d3a98b87d0bdda3ec026448929912f47fa764d) can propagate the whole shelf [u,v]_2 through the remaining drivers, and its collapse is equivalent to every adjacent input pair having merged. It is a sufficient test for the two exchanged histories to coalesce (not necessary if just their extremes coalesce).

For two full chronology words of the same driver multiset, any explicit adjacent-swap chain gives a certificate on the final height difference: sum each local charge, evaluated at the actual prefix height just before that swap. A swap whose incoming height is outside (0,max(a,b)) is free for this certificate regardless of where in the word it occurs. This is a weighted alternative to swap count and needs neither an assumed prime realization nor monotone behavior under a common suffix.

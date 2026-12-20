# A full Gilbreath Euler label window can stay hot in an integer lift

[Littlewood's prime sieve](https://github.com/eliottcassidy2000/math/blob/e78d30a0a427825df9064d0491911a2173f0044c/research/littlewood-gilbreath-near-euler-actual-integer-heat.md) finds four full Euler windows in one overlapping actual-prime cluster, all cooling to binary half-gap rows at depth 17. Does full coverage and the same gap cap force cooling on the corresponding integer models? No.

Start with the 39 consecutive half-gaps from prime 75,340,501 to prime 75,341,269:
```
20 10 18 5 1 9 2 9 9 1 5 7 5 10 3 9 2 13 2 4
26 16 14 3 27 1 5 13 9 5 1 2 4 23 10 2 31 24 24
```
Change only the half-gap at zero-based index 8 from 9 to 27. The cap 31, every parity bit, every named Euler label and their order, the entry sign, and the terminal lane mask are unchanged. The integer apex is now 2: the last five rows are [2,0,0,0,0], [2,0,0,0], [2,0,0], [2,0], [2]. Its last row alone shows that it never cooled. This shifted tape is **not** asserted to be consecutive primes; the distinction is precisely what the example tests.

**Exact smallest one-gap parity-preserving edits.** Independently trial-divide within each actual 40-prime interval, then test both signs of every even edit in increasing absolute value, rejecting nonpositive half-gaps, folding with ordinary absolute difference. The first hot edits at starts 75340487, 75340501, 75340541, 75340561 have sizes 26, 18, 24, 20; the locations are respectively {6,10,12}, {8}, {10}, {22}. All are positive edits and give apex 2. This is not a minimum over edits at several sites.

**Any finite prime wheel can also be kept, at the cost of the cap.** For a positive length-m half-gap row g, change only g_0 by adding D. Let B be the sum of the first entries of every absolute-difference row of the unchanged suffix (g_1,…,g_(m−1)). Every leftmost entry is the absolute difference of the previous leftmost entry and the current first entry of the suffix fold. Thus if g_0+D>=B there is never a left-boundary reflection and the apex is exactly g_0+D−B. For the edited window above B=52. Keeping the same first prime, add a multiple D of twice the product of any finitely many odd wheel primes: the full suffix values obtained by summing the half-gaps move by 2D, preserving their residues at all those primes and modulo four. There are arbitrarily large such D and arbitrarily hot apexes. This preserves wheel marks of listed positions, not primality or absence of intervening primes. The two obstructions therefore concern different relaxations: the cap-31 parity lift, and the unbounded wheel-preserving lift.

The [named Euler-lane law](https://github.com/eliottcassidy2000/math/blob/1647802ec6de000a417b488bc5701cd64509b08b/research/littlewood-gilbreath-near-euler-complement-and-first-prime-tours.md) still sharply separates covered from almost-covered walks in the parity model. Integer cooling requires information outside that model; in particular these synthetic lifts do not bear on the leading column anchored at 2.

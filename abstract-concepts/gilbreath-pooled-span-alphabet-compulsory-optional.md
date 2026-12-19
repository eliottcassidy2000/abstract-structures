# A compulsory pooled span tag needs five symbols; an optional tag needs three

Use the [pooled width-seven model](https://github.com/eliottcassidy2000/abstract-structures/blob/d1d73386f520cd41119781f5283515300f097b06/abstract-concepts/gilbreath-pooled-sign-span-bit-fixed-budget.md): cap 14, at most two gaps above 8, no endpoint pins, truthful parity, one pooled error across comparison signs, fresh second bits, and the span tag itself. Select at most three fresh observations from the received signs before their answers. A tag is a fixed function of either compressed span (S=\sum_i\lfloor w_i/2\rfloor) or raw half-span (R=\sum_iw_i); at most one tag can be read.

| Quantity tagged | Tag required on every mixed transcript, plus ≤2 bits | Tag may be skipped in favor of 3 bits |
|---|---:|---:|
| compressed span S | **5**, sharp on actual primes even with fresh feedback under compulsory use | **3** on the wheel |
| raw half-span R | **4** on the wheel | **3** on the wheel |

For compressed span, (S\bmod 5) works when compulsory: the parity report gives (R=2S+\sum_i(w_i\bmod2)), and factor 2 is a unit mod 5. An optimal optional tag, on (S=4,5,6,7,8,9,10,11,12,13), is `0,0,0,0,1,1,2,0,0,1`. Outside these values put 0. This concerns a tag that can itself be wrong. It is different from [trusted tags with two independent faults](https://github.com/eliottcassidy2000/math/blob/c7d134014178b848a97841c9440c2e4a820defc6/research/gilbreath-width-seven-raw-physical-span-two-independent-errors.md).

## The compulsory five-symbol lower bound occurs on consecutive primes

The values (S=7,8,9,10,11) form a clique. The table gives a pair of actual words for each edge, with their starting primes. In each row their true signs are at distance (3-t), and the two labels differ. When (t=3), the signs are identical, and each candidate has the lie available; two fresh bits cannot suffice if their tags coincide. When (t=1), each has used its lie in a common received sign transcript, and *all* second bits coincide across the pair. In either case the tag must separate, even with feedback on fresh queries.

| Edge | First word @ prime | Second word @ prime | Fresh distance t |
|---|---|---|---:|
| 9 / 11 | 3354323 @ 1597411 | 7354323 @ 419429 | 1 |
| 8 / 10 | 3354321 @ 8688571 | 7354321 @ 3431459 | 1 |
| 7 / 9 | 6613231 @ 229727 | 2613231 @ 883213 | 1 |
| 7 / 8 | 2123451 @ 6591643 | 2123453 @ 5706637 | 3 |
| 9 / 10 | 3234324 @ 2410687 | 3234326 @ 362347 | 3 |
| 7 / 10 | 2345121 @ 69463 | 2345343 @ 15906949 | 3 |
| 8 / 11 | 2345345 @ 2910199 | 2345123 @ 1069543 | 3 |
| 10 / 11 | 2334563 @ 9308557 | 2334561 @ 562963 | 3 |
| 8 / 9 | 1234324 @ 2697971 | 1234326 @ 1615631 | 3 |
| 7 / 11 | 4534353 @ 27416009 | 4512151 @ 13338953 | 3 |

Each listed prime block is verified by adding twice the successive digits to its start and testing every number in the resulting interval by trial division. The (t=1) pairs have zero full second-bit XOR. For the (t=3) pairs, identical tags leave the same residual state regardless of where the tag is read; two deterministic bit queries, even adaptive, have intersecting one-error answer balls.

## Optional tag and raw-span replay

From the linked width-seven wheel, form the received sign fibers. For every unlike pair in a fiber, let (e_1,e_2\in\{0,1\}) be remaining error allowances, and (z) the XOR of their second-bit masks. An allowed bank must give at least (1+e_1+e_2) differences. For the optional model, discard every fiber already covered by some triple of second-bit cells. There are **74** remaining fibers. For the compulsory model no such discard is made. Then for each pair of physical bit cells:
1. Subtract the number of their differences from each unlike-pair demand.
2. If a demand remains above one, or equals one with equal tag inputs, reject this bank.
3. Otherwise each demand of one requires an edge between its two input values. This bank is feasible exactly when all its edges are properly colored.

For each fiber this makes an OR over possible two-bit banks, each branch an AND of color inequalities. Collect the edges that are present in every surviving branch. On the optional *compressed* model these include the triangle (7,9,10), so two symbols cannot work on the wheel. Checking the displayed ternary tag against at least one branch of every fiber proves the upper bound. The same scan for optional raw half-span includes the triangle (20,24,26) and yields a ternary tag too.

The raw half-span integer recipes use 0 outside the following lists:
- Compulsory, at values `13,15,16,18,19,20,21,22,23,24,25,26,27,28`: colors `0,0,0,2,1,1,2,1,3,0,1,2,0,1`.
- Optional, at values `18,20,21,22,23,24,25,26,27,28`: colors `2,2,1,1,1,0,0,1,0,1`.

For the compulsory raw lower bound, a restricted-growth color search suffices on the 14 used raw values (unreferenced values are free). Order values by decreasing degree in the graph of edges common to all branches of a fiber, ties in decreasing numeric order. Assign colors (0\) through one beyond the maximum color assigned so far, but less than the alphabet size. Prune whenever some fiber has no branch whose assigned edge ends still differ. It rejects three colors in **27 recursion nodes**, including the root; four colors pass. These are finite first-hit decoders. Except for the compulsory compressed clique, the alphabet lower bounds above are on admissible tapes and are not claimed sharp on actual primes.

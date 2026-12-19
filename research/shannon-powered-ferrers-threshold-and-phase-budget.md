# The exact threshold and phase budget of the powered divisor board

This links the [guarded Zeckendorf/Ferrers address](https://github.com/eliottcassidy2000/math/blob/8038a74e4e85f31fdb57dfd71ae78df2f31290d7/05-knowledge/results/guarded_ternary_ferrers_decimal_metagraph_collatz_20261209.md), [Ferrers boundary recursion](https://github.com/eliottcassidy2000/math/blob/8038a74e4e85f31fdb57dfd71ae78df2f31290d7/05-knowledge/results/colored_ferrers_recursion_20261203/README.md) and the [marked 2–4–6–8 twin-sandwich tetrahedron](https://github.com/eliottcassidy2000/math/blob/8038a74e4e85f31fdb57dfd71ae78df2f31290d7/05-knowledge/results/twin_sandwich_2468_tetrahedral_gate_20261209.md). Rather than asking for rank, ask whether given named valuation rows can actually be told apart.

At a prime-power slot p^e, let t and s be row and column valuations and mark 1 when at+bs≥e, with positive integer exponents a,b. The column s cuts the ordered row list at max(0,ceil((e−bs)/a)). Rows at depths j−1 and j are separated if and only if some s≥0 has
```
(j−1)a < e−bs ≤ ja.
```
Such a column is literally the Ferrers bit [t≥j]. All other columns are repetitions or trivial, so a missing cutoff makes those adjacent depth rows identical. No change of field or linear combinations of the columns can recover an identical row.

## First h steps on one page

All named depths 0,1,…,h can be distinguished by one page if and only if
```
(h−1) max(0,b−a) ≤ a−1.
```
When possible, the least e is (h−1)max(a,b)+1. If b≤a, a descending AP of step b from e=(h−1)a+1 hits every interval of length a before crossing zero; a smaller e cannot hit the top interval. If b>a, at most one progression point lies in each interval and consecutive intervals must use consecutive points: 2b>2a prevents skipping a progression point between them. Consequently the top and bottom differ by (h−1)b. This is possible exactly if that difference is at most ha−1; putting the lowest hit at 1 achieves the minimum e. Translate the intervals by da to distinguish the depths d,d+1,…,d+h instead.

In particular with (a,b)=(2,3) the first two cutoffs coexist at e=4 (residual levels 4 and 1), but three cutoffs never fit on one page. The board with (a,b)=(1,2) cannot distinguish even 0,1,2 on any single page. This is an oriented limitation: swapping a and b may preserve rank, but does not preserve which rows can be distinguished on the named ladder.

## Optimal number of large pages

Even when one page fails, exactly ceil(b/a) page phases suffice to keep arbitrarily many consecutive cutoffs starting at 1, and fewer cannot do so uniformly. Let g=gcd(a,b). Write a'=a/g and b'=b/g. A phase e mod b maps to the residue ceil((e mod b)/g) mod b' (using residues 1,…,b or 0,…,b−1, with the same cyclic map). Cutoff j accepts the a' consecutive phase bins in the circular interval ((j−1)a',ja']; for b≤a every phase works. When b>a, multiplication by a' permutes all b' starting bins, hence the problem is exactly to hit every a'-consecutive arc of the b'-cycle. The cyclic gap between chosen bins must be ≤a', proving the minimum ceil(b'/a'). Choose bins spaced by a' until the last gap. For any finite requested range, choose positive e representing each phase beyond its top threshold; then s≥0 is automatic. This uses multiple actual pages, not a clever coding of an unchanged page.

The retained cutoff vector is unary Ferrers data; successive differences give the disjoint marked depth bands. A 0/1/2 depth class can be recorded in the old guarded code by 00/01/10 followed by a zero separator, without any ambiguity between adjacent blocks. This is a reversible read when the two required cutoffs exist, not a way to restore a missing physical read. At e=4 for (a,b)=(2,3), the two columns produce the two low cutoff bits explicitly.

## Apply both primes to the marked sandwich

On the ternary side, cutoff 1 applied at m−1 and m gives the archived lower-block and live marks, and cutoff 2 applied at m+1 gives the upper-depth mark. Thus one such prime-power page realizes all three marks exactly iff b≤2a−1, first at 3^(max(a,b)+1). This recovers the distinct rows for m=2,4,6,8. On the dyadic side, the labels 2,4,8 live at depths 1,2,3 and need the translated pair of cutoffs 2,3, first at 2^(a+max(a,b)+1) under the same condition. At a=b=1 these thresholds are visible on the joint modulus 2³·3²=72. To isolate the ternary cut use a column whose 2-part is saturated, and conversely; CRT makes the two ledgers independent. The extra prime also allows a local zero residue to be marked without deleting the global physical row (e.g. 8 is zero on the 2³ slot but not on the 3² slot). All statements concern named local marks, not primality of the flanks.

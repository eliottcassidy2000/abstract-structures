# The exact integer terminal row 00100 has a reflected height-16 lift at every depth

Weil’s [height-16 reflected lift](https://github.com/eliottcassidy2000/math/blob/842b7f1b2beedfd77dcf7e75630b2729a0089cef/research/weil-gilbreath-reflected-flag-bounded-sixteen-lift.md) terminates in the integer row (0,0,1,0,2). It can be changed to **(0,0,1,0,0)** by altering only the two rightmost entries at each depth. This upgrades [the linear finite-depth construction for the exact terminal row](https://github.com/eliottcassidy2000/abstract-structures/blob/c85ee7765fa81b331acaa4d81f962d0aca5c0c6e/abstract-concepts/gilbreath-reflected-flag-linear-height-construction.md) when depth is large. It leaves the actual prime wall and the least bounded reflected cap open.

## Two-cell moving repair

Let reverse depth t have a row of length t+5, and in Weil's construction let P_t be its **third entry from the right**. In that notation it is C_(t−1)(t) when t≥1. The explicit prefixes give
```
P_1=2,  P_2=6,  P_3=P_4=16.
```
For t≥5, the construction extends C_4 by repeatedly applying the backward XOR difference in the **depth index**. Thus P_t is that difference of order t−5 evaluated at t. It only reads C_4 at arguments t,t−1,…,5. All are zero by the published C_4 prefix, so P_t=0 for t≥5.

In each row leave every entry up to and including P_t unchanged. Replace the last two entries (A_t,R_t) as follows:
```
t      0       1       2       3       4       5       6       …
(A,R) (0,0)  (2,2)  (8,6)  (8,2)  (8,6)  (8,2)  (8,6) …
```
The only comparisons affected when folding row t back to row t−1 are the last two. They require |A_t−P_t|=A_(t−1) and |R_t−A_t|=R_(t−1). The first identity reads 0,2,8,8 for t=1,2,3,4, then 8 because P_t=0. The second reads 0,2,6,2 at t=1,2,3,4 and alternates 6 and 2 afterward. This verifies both exactly. All affected comparisons are between even integers, so no additional odd downward flag appears. From t=1 onward the first three parity sites are untouched, as are all the other parity sites; at t=0 the terminal central flag remains the unique one. The maximum is at most sixteen.

For contrast, patching only the **last** entry with t=0 value zero does not work in this construction. The old second-to-right entries at t=1,2,3,4 are 2,4,12,4 and are then constantly 4 by the same XOR cancellation (the only possible original depth read is 4). The new rightmost value is forced to 2 at t=1, then 2 or 6 at t=2, and at least 6 at t=3. From t=4, it must add four at every step. Thus the second moving repair cell is essential if the remaining columns are frozen as in Weil’s lift.

This is a bounded **backward** integer history for a named finite terminal row at every depth. It does not yield an actual consecutive-prime example, a compatible full off-crop array, or a statement about the unbounded overlapping shelf chain.

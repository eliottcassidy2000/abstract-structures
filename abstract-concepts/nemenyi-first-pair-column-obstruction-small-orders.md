# At the first pair-column threshold, five holes require an extra triple

Keep all binary pair loops on n holes and add m distinct triple loops. Let r=d−(n−1). Testing both a singleton and its complement forces each triple incidence degree into [r,m−r]. Summing gives two different counting bounds:
```
m ≥ ceil(nr/3),     m ≥ ceil(nr/(n−3))  (n>3).
```
The second bound is from the complement singleton, not the global complement, whose own bound is m≥d. This extends the [pair-bank augmentation analysis](https://github.com/eliottcassidy2000/math/blob/da3303ee98965e3088ab5b84805004a581c01cb4/research/nemenyi-tournament-pair-bank-optimal-odd-loop-augmentation.md).

At d=2n−3 and n=5,6,7 the sharp minima are **8, 9, 12**. For n=5 the new complement bound gives 8, while the global and degree-lower bounds only give 7. In fact all 15 optimal five-hole banks are obtained by deleting two triples whose union is the full five-set. To see this, the complete bank has degree six and at m=8 the cap is five, so every vertex must be in a deleted triple; conversely the degree after deleting such a pair is four or five. Every two-mark difference has between four and six odd readings: there are six in the full ten-triple bank and at most two are deleted. Its complement has between two and four. Those checks with the full-support check exhaust the cases. There are five choices of the shared vertex and three ways to split the other four into two unordered pairs.

The following certificates use bit weights 1,2,4,… for the vertex indices:
```
n=5: 7,11,14,21,22,25,26,28
n=6: 7,11,19,35,13,22,44,52,56
n=7: 7,11,19,35,67,13,28,52,100,88,104,112
```
For each certificate, the exact replay is to take all nonzero masks u and minimize popcount(u)(n−popcount(u)) + number of triples t with odd popcount(t & u). The minima are respectively 7, 9, 11. The lower bound for six holes is m≥d=9, and for seven the degree-lower bound is m≥12. In the tournament picture the pair loops distinguish cuts, not the marked lift. The first small exception here is not caused by an equal pair of columns: it is the need to protect both the cut of a singleton and its opposite marked lift.

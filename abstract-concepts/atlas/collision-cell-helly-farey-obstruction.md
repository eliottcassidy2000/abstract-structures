# Collision-cell Helly obstruction and Farey saturation

[Proof and replay](https://github.com/eliottcassidy2000/each-problem/commit/43d492a5730f9bd4222371312a97c511d7528859), from S516.

Cut time only at observer collisions. In each cell, a runner's allowable time is a closed interval. Failure of a source-gap visit anywhere in the cell is exactly a disjoint pair of these intervals. For coprime reduced speeds a,b, the pair collision-cell determinants d run once through 1,...,a+b−1. Cell width is min(d,a,b,a+b−d)/(ab); obstruction iff n min(d,a+b−d)<a+b. With K=ceil((a+b)/n)−1, L=min(K,a,b), obstruction mass is [L(L+1)+2(K−L)min(a,b)]/(ab).

Summing pair masses <1 suffices for every row that passes. For the initial row it is exactly 1−(2/n)Σ_{a<n,gcd(a,n)=1}1/a; each bad global cell owns one bad pair, and the positive feasible-cell mass contains only wall-tight witness points. Mark a cell containing a witness separately from safe-time length. This is a closed arithmetic certificate and not a general LRC proof.

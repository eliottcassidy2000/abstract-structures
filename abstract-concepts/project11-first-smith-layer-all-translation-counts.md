# Mixed translations have an exact first Smith layer for all step counts

[Riemann's complete derivative block](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ded37854130b56aa34eecba023d4e9b18e43f9d5/research/riemann-translation-smith-complete-derivative-first-layer.md) handles p−1 divisible steps, while [Hadamard's kernel intersection](https://github.com/eliottcassidy2000/math/blob/6b7be76f16122fe1698665c99adc55cf13a782bd/research/hadamard-project11-mixed-depth-first-smith-layer.md) handles one. Here is a single block rule for all counts, including a nonrectangular cutoff. This is the ordinary polynomial layer over Z_p, not a calculation of higher Witt carries or absolute-shtuka gluing.

Take r nonzero p-divisible translation differences, with valuations summing to S, and a unit translation differences, all in one variable on degree <N. Divide the operator by p^S and reduce mod p. Its rank counts precisely the Smith factors of original valuation S. The normalized divisible differences reduce to unit multiples of D=d/dx, since all terms beyond the linear one have an extra factor of p on integral monomials. Unit differences are Δ_1 times commuting invertible factors in the characteristic-p reduction. Thus the rank is that of Δ_1^a D^r. If r≥p or a≥p it is zero, since D^p=0 and (translation by 1)^p=1 mod p.

For 0≤r,a<p write N=Q p²+H. The required count is
```
Q (p−r)(p−a) + sum_d rank_(F_p) M_d ,
where F_H = {(i,j): 0≤i<p, 0≤j<p−r, p i+j+r<H}.
M_d has columns from F_H with i+j=d and rows from F_H with i'+j'=d+a,
and entry M_d[(i',j'),(i,j)] = binom(a,i'−i) mod p.
```
An out-of-range binomial is zero. In particular the remainder uses only O(p) matrices of dimension at most p, regardless of N. Replacing the final staircase by its enclosing rectangle would generally overcount.

## Proof

Work over F_p. Put Y=x^p and Z=Y^p−Y. Translation fixes Z, as does D. The polynomials Z^b Y^i x^j, with 0≤i,j<p, are monic of distinct degrees b p²+i p+j and form a degree-adapted basis. Differentiation D fixes Y and Z and lowers just j. Consequently D^r maps a full p² block onto the tensor span of Y-degree <p and x-degree <p−r; on the last block it produces exactly the named downset F_H.

Diagonal translation on the full block is a regular module tensored with a (p−r)-dimensional module for the cyclic group of order p. The tensor is p−r regular blocks: in the group-element basis of the first factor, the map g⊗w↦g⊗g^(−1)w straightens the diagonal action to action on the first factor alone. Each regular block contributes rank p−a. This is the same modular tensor mechanism used in [the Jordan-block literature](https://www.math.okayama-u.ac.jp/mjou/mjou51/_09_Iima.pdf), but here the filtration cuts the smaller final block.

For the final block use normalized falling factorials in both variables (all their degrees are below p, so factorials are units). Because F_H is downward closed, the basis change stays within the block. The two individual translation differences lower i and j, respectively. On the dual they become multiplication by u and v in the monomial quotient retaining F_H. Diagonal translation minus identity becomes multiplication by u+v+uv. The automorphism v↦(1+u)v preserves the monomial ideal and conjugates multiplication by u+v to this operator. The a-th power of u+v is homogeneous, so it splits into the stated binomial matrices along total degrees. This also explains why the degree cutoff must stay marked.

The formula was checked against direct modular monomial differentiation and translation on 2,948 combinations with p=2,3,5,7. For example at p=3,r=1,a=1, the ranks at H=0,…,8 are 0,0,0,1,1,1,2,2,3, and each full nine-degree block adds four. At r=p−1 the final diagram is a single column and recovers Riemann's second Pascal clock. The calculation determines the lowest allowed valuation only, not the higher Smith profile.

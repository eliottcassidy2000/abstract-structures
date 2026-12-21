# A sharp mixed-moment completion for three shore shadows

[Hadamard's integer trade](https://github.com/eliottcassidy2000/math/blob/9a5ff6117bf383d8d777ddf667b5f64633204574/research/hadamard-gilbreath-three-shadow-integral-trades.md) shows that both shore histograms and the index diagonal can agree while the literal third row changes, even on consecutive primes. The cubic moment detects a single switch. Here is the full recovery rule for an arbitrarily overlapping family of switches.

For an m-by-n integer-weighted board (m,n ≥ 3), let P(x,y) = Σ A[a,b] x^a y^b, with zero-based indices. The three shadows are P(x,1), P(1,y), and P(t,t). In the common-shadow difference, their vanishing gives P = (x−1)(y−1)(x−y)Q, with deg_x Q ≤ m−3 and deg_y Q ≤ n−3. This follows over the integers by successive monic division, since restriction to each next line leaves the previous factors nonzero. With one side at most two the common-shadow fibre is already rigid.

Set u=x−1 and v=y−1. Define M[i,j] = Σ binom(a,i) binom(b,j) A[a,b] and let q[i,j] be the coefficients of Q(1+u,1+v). For the board difference,
    
    M[i+2,j+1] = q[i,j] − q[i+1,j−1].

Read the rectangular bank 0 ≤ i ≤ m−3, 0 ≤ j ≤ n−3. In increasing j, recover q[i,j] by adding the already recovered q[i+1,j−1], interpreted as zero outside the rectangle. For two candidate boards subtract their reports; for absolute decoding subtract any integral base board with the given shadows. The bank has exactly (m−2)(n−2) entries. Its matrix is unit triangular: the recovery needs no division or rational reconstruction, and works after reduction modulo any modulus. No smaller fixed bank of linear scalar readings determines all integer boards within their three-shadow fibres, by the rational rank of the difference lattice. This claim of minimality is for unrestricted integer boards, not prime charts or 0/1 boards.

The degree ceiling m+n−3 is also sharp for unrestricted weights: Q=u^(m−3)v^(n−3) gives a nonzero difference with vanishing moments of every total degree below m+n−3, while the bank above reaches that degree. More generally all moments through degree D determine exactly the q coefficients with i+j ≤ D−3: sufficiency follows from the recursion and necessity from homogeneity of u²v−uv². Thus higher moments separate successive layers of superposed trades, rather than just repeating Hadamard's cubic check.

## Binary boards can hide arbitrarily many low-degree moments

For k ≥ 0 use P_k=G ∏_{i=0}^{k−1}(x^(3·2^i)−1), with G=(x−1)(y−1)(x−y). All subset sums of the shifts are distinct multiples of three, so the translates of the six-cell support of G do not overlap. The positive and negative parts give disjoint 0/1 boards of size (3·2^k)-by-3 with 3·2^k cells on each side. Both shore histograms and all index diagonals agree exactly. All moments of total degree ≤k+2 agree, and they first differ at degree k+3: in (u,v) the lowest nonzero term is (∏ 3·2^i) u^k(u²v−uv²). This is a board construction, not a prime realization or a claimed binary lower bound of m+n−3.

## Three archive transfers

- [Degree-six Prouhet switch library](https://github.com/eliottcassidy2000/math/blob/5c7e086411ca395e317cae355ae95fe07c4c63cc/research/prouhet-degree-six-sharp-142-mark-library.md): use its disjoint-shift construction *on an existing bivariate trade*. Multiplying keeps all three shadow cancellations while increasing the order at (1,1).
- [Moore-57 edge grid and Smith types](https://github.com/eliottcassidy2000/math/blob/5c7e086411ca395e317cae355ae95fe07c4c63cc/research/weil-moore-57-edge-grid-exact-smith-and-transversal-lattice.md): check the integral measurement map, not just its rank. Here all invariant factors of the residual moment bank are 1, so there is no additional bad reduction.
- [Zeckendorf–Ferrers stripe and marked fibers](https://github.com/eliottcassidy2000/math/blob/5c7e086411ca395e317cae355ae95fe07c4c63cc/research/eight-plane-zeckendorf-ferrers-three-sheet-addresses.md): the triangular coordinates preserve the address of each trade coefficient. A single sum of them, such as the cubic moment, can discard spatial information even though it reads a named elementary switch.

Next target: find which fewer coordinates suffice when a prime window restricts the possible trades, or show that real prime windows can defeat every bounded degree. Neither follows from binary-board cancellation.

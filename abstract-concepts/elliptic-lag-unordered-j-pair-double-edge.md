# The unique repeated unmarked elliptic pair is the discriminant −15 pair

[Euler's lag quotient](https://github.com/eliottcassidy2000/math/blob/7d637970c82050b0f0844defb836b2200d5ac61c/research/euler-elliptic-tournament-lag-j-pair.md) sends B to the unordered pair of j-invariants with sum 256B²+784B−6656 and product 4096(B+17)³. This map itself has an exact collision: two different generic dihedral quotient values can give the same unordered pair, at most once. For characteristic p>13, the repeated pair is precisely the two roots of

    j²+191025j−121287375,

the discriminant −15 Hilbert class polynomial. For the **rational extremal** quotient over F_p this collision occurs iff p≡7 or 13 mod15. Both colliding quotient values then have signs (+,−), so neither has a rational named lag.

## Exact algebra

Suppose B and B' are distinct and have the same unordered j-pair. Equality of sums gives B+B'=−49/16. Put U=B+17, V=B'+17, and s=495/16, so U+V=s. Equality of products gives U³=V³, hence U²+UV+V²=0 and UV=s². Conversely these coefficients give the collision. Thus U,V are the two roots of u²−su+s², of discriminant −3s². They give generic B-values: substituting B=8 or −8 into the cleared quadratic gives (5·7·13)² or (3·3·7·7)², respectively, nonzero for p>13.

The common j-sum is −191025 by substitution, and U³=−s³ gives product −495³=−121287375. The j discriminant is 5·85995², nonzero for p>13. The identification with the Hilbert class polynomial and its inert-prime supersingularity are recorded, for example, in [Adventures in Supersingularland](https://www.tandfonline.com/doi/full/10.1080/10586458.2021.1926009).

## When it occurs on the rational extremal quotient

Both generic B-values are rational iff χ(−3)=+1. Both j-values are supersingular iff χ(−15)=−1. Together these are χ(−3)=+1 and χ(5)=−1, equivalently p≡7 or 13 mod15. In that case the two j-values are conjugate and not rational. Thus neither w above either B can be rational, since j is a rational function of w. Their signs are consequently mixed; the [extremal order-four veto](https://github.com/eliottcassidy2000/abstract-structures/blob/8c7c517a8a0c1f728caaa1946ebe5e4918300058/abstract-concepts/elliptic-lag-dihedral-frobenius-square-tests.md) excludes (−,+), leaving (+,−). Examples: B=2,25 over F₃₇ and B=7,41 over F₄₃. This is a collision of two distinct unmarked edges, not Euler's different phenomenon of equal j-values *within* one edge, and not a BSD rank statement.

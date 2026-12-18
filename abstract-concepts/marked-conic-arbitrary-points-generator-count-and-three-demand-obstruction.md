# Arbitrarily many conic marks: minimal generators and a three-demand obstruction

Generalize the [three-mark Witt algebra](https://github.com/eliottcassidy2000/absolute-shtuka/blob/286be628988a93f978973cdc0be90db4cf856f36/sources/witt-conic-marked-algebra-minimal-generators-normality.md) to a split smooth plane conic C with r distinct rational marked points. Give the tangent parameter weight one and its normal linear equation weight two at each point. Write W(m;n) for the degree-m forms with weighted orders at least n=(n₁,…,n_r), each n_i nonnegative. This is a conic model; it does not assert additional tests in the original three-chart Witt source.

The exact dimensions are
```
dim W(m;n) = sum_(0≤j≤floor(m/2)) max(0, 2(m−2j)+1 − sum_i max(n_i−2j,0)).
```
The marked algebra has exactly
```
3+2r+binom(r+1,2)                         generators in degree one,
3^r − sum_(s=0)^4 [z^s](1+z+z²)^r        generators in degree two,
0                                         in all higher degrees.
```
For r=3 this is 15+4=19; for four marks it is **21+31=52**.

## Counting and generation

Restriction to the conic has degree 2m on its projective-line parametrization; the marked conditions impose ordinary root multiplicities n_i. A section meeting those conditions lifts by pairing its roots and using secants or tangents. The result descends by linear rank after extension to the algebraic closure. In the kernel divide by the conic equation, lowering degree and each demand (floored at zero) by two. This gives the dimension sum.

On degree-one restrictions, the dimensions for demand sums 0,1,2 are 3,2,1 respectively, and no other demands are possible. Chord products generate the restriction part of every marked piece. In degree two, the conic equation can carry any tag in {0,1,2}^r. At total tag four its tag type is (2,2), (2,1,1), or (1,1,1,1), omitting zero entries. Use two different pairings of the four marked copies. Their chord/tangent products are nonproportional plane polynomials with proportional restriction, so their difference gives the conic in that grade. A smaller tag is obtained by forgetting demands, provided there are at least two points so a total tag four exists. In the one-point case the same conclusion follows directly from writing the conic as the sum of its tangent coordinate times a unit coordinate and a quadratic in the remaining filtered coordinates. The zero-point case is just the polynomial ring. Thus only tags of total five or greater yield new degree-two generators: they cannot be a product of two lines with at most two marks apiece. Iterated division by the conic proves there are no higher generators.

## The largest three demands decide feasibility

For r≥3, sort the demands and call the largest three a≥b≥c. Then W(m;n) is nonzero exactly when
```
a+b ≤ 2m, except at equality with b=c odd.
```
This extends the [three-mark parity test](https://github.com/eliottcassidy2000/math/blob/48d40ebd8e5d050a6a5d9a96fc0dc2f7024dcd9f/research/heraclitus-witt-conic-three-cap-parity-holes.md): all further marks can alter multiplicity, but not which degrees occur.

Indeed each restriction layer needs 2m−4j−sum_i(n_i−2j)_+≥0, bounded above by 2m−a−b. At equality, feasibility requires and is equivalent to c≤2j≤b, with 2j≤m following from b≤m. Such an even number exists except at a single odd value b=c. With strict slack the same choice works if the interval contains an even number. Otherwise take 2j=b+1: every demand except possibly a disappears. When a>b this loses exactly one unit relative to 2m−a−b, which strict slack supplies. When a=b it loses two; slack is then even and at least two. The chosen layer is legal since b<m under strict slack.

For a tangible difference, the tag (3,3,2,2) at degree m=4 gives fewer directions than (3,3,2,0), but both are feasible. Extra marked sites similarly change multiplicity before moving the feasibility boundary in the [two-boundary Gilbreath observer](https://github.com/eliottcassidy2000/math/blob/308cfb85f10a3e337a33d43362a98d7db4576135/research/gilbreath-width-seven-eight-unique-obstructing-right-fibers.md); that is an analogy, not a map between the two models.

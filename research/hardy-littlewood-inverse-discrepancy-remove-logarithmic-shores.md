# Remove both polylogarithmic divisor shores from the signed twin inverse sum

The [nonzero inverse-mode reduction](https://github.com/eliottcassidy2000/math/blob/8ba8f4178e9c126fa9d2eb82d22a4cdd6cc71704/research/hardy-littlewood-deficit-modular-inverse-discrepancy.md) leaves a signed inverse discrepancy with divisor product ab>D, D=floor(X/log^B X). The entire part with min(a,b)≤log^C X is negligible for every fixed C, even uniformly in the two cutoff parameters of its sufficient bound. This is a cancellation of actual signed floor discrepancies, not another evaluation of the continuous main term.

Let Q=(log X)^C. In that note's notation, for each A>0, uniformly in X≤t≤2X and D<Z≤(2X)(2X+2), one has
     
    Σ_(odd a≤2X, odd b≤2X+2, (a,b)=1;
       D<ab≤Z, min(a,b)≤Q) μ(a)μ(b) E_(a,b)(t) ≪_(A,B,C) X/(log X)^A.

The weights and integration in the original criterion then also discard this region at o(X), by its same product partial summation.

## Fix the smaller shore and move the inverse to it

First take odd a≤Q fixed. For coprime a,b, modular reciprocity gives
     
    inv_a(b)/b + inv_b(a)/a ≡ 1/(ab) mod 1,

where inv_a(b) denotes the inverse of a modulo b, with zero for modulus one. To verify the identity, multiply by ab: the numerator is 1 modulo each of a and b. Thus the two fractional parts forming E, on a fixed reduced residue class of b modulo 2a, each have the shape

    {c + (u/2 + 1)/(ab)},   u=X or t,

where c depends on the residue class but not on b. For b≤Q fixed instead, use the original phase directly: in each reduced residue class of a modulo 2b each fractional part has shape {c+u/(2ab)}. These are exact identities for fractional parts, including ties. The case of modulus one follows by taking the inverse on its trivial residue space to be zero.

For the freely varying shore m, the product cutoff confines it to one interval m>D/min(a,b), along with the upper cutoffs. This lower endpoint is ≫X/log^(B+C) X. On the real interval of possible m, the nonconstant argument of either floor varies monotonically by O(log^B X), since the product exceeds D. A fractional part of such a function has total variation O(1+log^B X): count its integer crossings and the smooth variation. This is the step that keeps the exact inverse orientation and still gives a small norm for a fixed residue class.

## Apply Möbius Siegel–Walfisz only after that change of coordinates

For each reduced residue class of modulus at most 2Q the classical [Möbius Siegel–Walfisz bound](https://math.dartmouth.edu/~stevefan/papers/The%20Davenport-Halberstam%20Theorem%20for%20Mobius%20Function.pdf#page=3) gives uniform partial sums O_K(X/log^K X) on the above interval, for every fixed K. Indeed log of the running upper endpoint is comparable to log X all along the interval. Partial summation against the bounded-variation fractional parts costs at most O(log^B X). There are O(Q²) pairs of a small modulus and a residue class. Take K>A+B+2C+2. The two small-shore regions are disjoint for large X because Q²<D. This proves the stated estimate.

So the exact twin triangle criterion may discard both logarithmically thin shores: its unresolved end must have **both** divisors above every chosen fixed log power, with the modular inverse retained. The proof does not give a power-sized cutoff and does not bound the balanced inverse sum. Compare the [Farey determinant switch](https://github.com/eliottcassidy2000/math/blob/1818afa771ead69e3c927bed929d6ea37a9ad0cf/research/hardy-littlewood-deficit-selberg-determinant-two-mobius-rays.md): it removes bounded quotient rays in the logarithmic average, whereas this removes small *divisor* shores in the ordinary weighted estimate.

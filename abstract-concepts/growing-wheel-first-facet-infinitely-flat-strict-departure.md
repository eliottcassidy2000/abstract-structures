# The limiting wheel curve leaves its first facet strictly, but exponentially flatly

[Littlewood's first-facet endpoint](https://github.com/eliottcassidy2000/math/blob/ca699e8e4701c451b626ffd071d53675bea04a2c/research/littlewood-gilbreath-limiting-first-facet-renewal-endpoint.md) gives the limiting defect density δ_*≈0.1689117822 at price 2. What happens immediately below that price? Let g(λ) be the limiting support (retained density minus λ times defect density). For all sufficiently small positive ε,
`0 < g(2−ε)−(1/2+δ_* ε) ≤ C exp(−c/ε)`
for absolute c,C>0. More explicitly a witness gives a lower bound of order at least ε·2^(−8/ε). Thus there is **no adjacent linear interval in price**, even though this side agrees with the tangent to every polynomial order. The claim concerns the growing-wheel/fair-color limit, not a prime distribution.

## Upper bound from the integer primary score

Use Littlewood's four-letter renewal with reset blocks 0011 and 1100, mean spacing 32 letters. In the 1100 case the normalized starting score vector in state order (last color, next expected bit) is
`v(ε)=(-1,0,-3+ε,-2+ε).`
The other reset type is its color complement. A fresh excursion consists of blocks through and including the next reset. Evaluate its score from v(ε), using the raw finite four-state accept/skip update (clipping preserves the same maximal score). Its possible scores are affine functions G+εE, with integer primary G and slopes E between 0 and T+1 when the excursion has T letters. Consequently if ε(T+1)<1, a primary loss cannot beat the lexicographically best primary optimizer, and the score is exactly its tangent. For any T the discrepancy is nonnegative and at most ε(T+1). The reset probability 1/8 per fresh block makes the expectation over T+1≥1/ε at most C exp(−c/ε); dividing by the mean cycle length proves the upper bound. The derivative term is δ_* by the renewal law.

## A repeatable explicit excursion makes the gap strictly positive

Start from v(ε), and take the word
`0100 · (0000)^r · 0001 · 0011.`
For disjoint four-letter resets the only reset in this fresh word is the last block. For 0≤ε≤1/4 its total score is exactly
`max(6, 2+(2r+5)ε).`
To replay this directly, after 0100 and the 4r zero letters the raw score vector is `(x−1,x,1,−2+2ε)` with x=(2r+2)ε. Each pair of further zeros adds ε to both of the first two entries, leaving the others unchanged. For the final eight letters 00010011, the maximum future score increment from each single starting state is respectively `(3+2ε,2+3ε,5,4+2ε)`. These four entries follow from the literal skip/accept rule below. Adding the vector gives the four candidate values 2+(2r+4)ε, 2+(2r+5)ε, 6, and 2+4ε, proving the formula.

    step(a,c):
        b = copy(a)
        for old color p, expected bit j:
            b[c,1-j] = max(b[c,1-j], a[p,j] + 1 - (2-eps)*((p XOR c)!=j))
        return b

At ε=0 this excursion has primary score 6 and tangent slope 0. Choose r=ceil(2/ε). Its actual gain above that tangent is at least 5ε. Starting after the opposite reset, take the complement of the same word. This event has probability 2^(−4r−12) in either case. All other excursions contribute nonnegative gain above their own tangent, so averaging the displayed contribution gives a positive lower bound at least c' ε·2^(−8/ε) for a fixed c'>0. The two exponential rates are not claimed optimal. The word exhibits why tests at ordinary rational precision can appear to see a perfectly linear neighbor to the first facet, even though there isn't one.

## Sharper analytical upper envelope by scanning all reset alignments

The common exponential scale was also found independently by [Riemann](https://github.com/eliottcassidy2000/math/blob/eb4509d04a7cfc90553ed7ea91db74e9ba5ba586c/research/gilbreath-growing-wheel-first-facet-endpoint-regeneration.md#there-is-an-exponentially-flat-but-nonzero-turn-past-the-first-facet) with a different witness. For an explicit upper rate, use the same 0011/1100 reset but stop at the first occurrence at *any* alignment wholly in fresh letters. The word above remains a valid first-hit witness: neither reset occurs before its terminal 0011. Complement symmetry still makes renewals identical whichever reset ended the last cycle.

Track the longest suffix that is a proper prefix of 0011 or 1100. After the first letter the three possible prefix lengths 1,2,3 have surviving transitions 1→1,2; 2→2,3; 3→1 (the other transition resets). The adjacency matrix has Perron eigenvalue ζ satisfying ζ(ζ−1)²=1 with ζ>1, and is irreducible and aperiodic. Hence P(T>t)=O((ζ/2)^t); solving the three elementary mean-wait equations gives mean reset length 11 including that first letter. The same integer-gap argument at T+1≥1/ε now yields
\`g(2−ε)−(1/2+δ_*ε) = O((ζ/2)^(1/ε))\`.
This is a proved bound with an explicit rate, not a claim that the exponential rate is sharp; determining the least primary sacrifice per extra defect in reset-avoiding excursions remains open.

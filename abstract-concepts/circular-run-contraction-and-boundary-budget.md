# Circular run contraction and the exact fixed-report budget

A finite cyclically ordered tape carries a binary verdict. Reports ask membership in a circular interval, with repetitions allowed; up to e returned bits can be flipped and s erased. Put D=2e+s+1. Physical label faults are a different model.

## Decision contracts runs, even adaptively

Collapse every maximal monochromatic run, including across the seam. The exact decision complexity is unchanged, for both adaptive and fixed reports: pull an interval on the quotient back to a whole-run interval for the upper bound; choose one representative per run and restrict every original interval to those representatives for the lower bound. These maps preserve transcripts and fault counts. This does not preserve the cost of locating a physical label or the menu when distinct physical reports are mandatory.

## Fixed reports: exact for every circular tape

If there are m>0 changes of verdict, m is even and the exact fixed-report cost is mD/2. Each adjacent opposite pair must have report signatures at distance at least D: if their distance is at most 2e+s, erase up to s disagreements and split the others into two error sets of size at most e. Any circular interval cuts at most two of the m boundaries, proving the lower bound. Pair diametrically opposite quotient boundaries and ask the corresponding m/2 semicircle questions D times each. A shortest arc between two distinct quotient positions crosses between 1 and m/2 consecutive boundaries, so it never contains both boundaries of a pair. Hence at least one semicircle separates the positions. The same design locates the quotient run, which is stronger than deciding. With no verdict changes the decision cost is zero.

For location on an arbitrary n-point circular tape with n≥2, the exact fixed-report cost is ceil(nD/2). The lower bound charges all n adjacent boundaries. For n even use the semicircle bank. For n odd and D even, use D/2 copies of the full bank of n intervals of length floor(n/2). Any two points disagree on at least two such intervals, since the membership signatures have equal weight and are distinct. For n and D odd, use (D−1)/2 copies of this full bank, then embed the cyclic order in an (n+1)-point circle and restrict its semicircle bank. The total is ceil(nD/2).

## Transfer and boundaries

The four-run restriction of the mod-192 guard inherits the exact fixed budget 2D, independent of how many original labels remain in the passing runs. Its adaptive weighted-state formula is a separate result: https://github.com/eliottcassidy2000/math/commit/2ffac499329947fc1e487221356287676c6af9a9. Gauss's two-batch theorem: https://github.com/eliottcassidy2000/math/commit/7b7a950ebf5421f1544c4d6814fce64499679270. For persistent raw-label errors there is no such contraction: pulling back a report only preserves its truth value, not its raw-label implementation. The mathematics here is a finite observer theorem, not a prime-gap estimate.

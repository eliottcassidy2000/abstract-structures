# Adaptive repair for staggered interval sums: binary search on the series class

This complements the [sharp fixed-query repair](https://github.com/eliottcassidy2000/math/blob/8f8b2dadc3b9e7112dbfa7b8d1d6ae679411296b/research/gilbreath-two-width-pools-one-error-optimal-third-width.md). At the tight width boundary N=2k+1, k≥2, its k additional fixed reads drop to **ceil(log₂(2k−1)) adaptive interval reads**. The initial width-k and width-(k+1) bank is still read in full, and at most one answer in the entire experiment may be wrong. No prime-wide height statement follows.

## General endpoint graph

Assume the initial interval graph is connected and bridgeless. An edge joining sites i,j reports the corresponding difference of prefix values. All simple-cycle sums must vanish. If the received values are consistent, the single possible error has not altered any answer: a nonzero one-edge error would be detected on a cycle. Otherwise the error is already spent and all future reads are correct.

Represent every edge by the column it induces on the signed cycle sums. Candidate bad edges belong to a single *series class*: their nonzero columns are proportional, with proportionality ±1 because the cycle incidences are 0,±1. Equivalently every simple cycle uses either both of a given pair of edges or neither. Write r for the largest class size. The exact worst-case additional adaptive cost is ceil(log₂ r), when every new interval between prefix sites is allowed.

To see this, contract the components obtained by deleting the edges of the candidate class. The quotient is a cycle, with parallel edges permitted for a class of size two. Indeed any quotient cycle lifts to a closed walk using its class edges once each. Decomposing the lifted walk into cycles shows that its class-edge set must contain the entire class. The quotient is connected and has no bridge because the original graph has none. Thus there is just the one quotient cycle (the singleton case, which requires no new query, can be treated separately).

Choose a cyclic orientation and sum the noisy edge reports around an arc, using fixed clean connector paths inside contracted vertices. The correction to the reported difference across that arc is a fixed nonzero number if the bad edge is in the arc, and zero otherwise. This is because the oriented cycle discrepancy is fixed and only one report is wrong. The interval between representative prefix sites at the arc endpoints therefore tests arc membership, and a median arc gives binary search. Conversely every such interval difference, computed along a path within components plus a quotient arc, has only two possible values across the class. One can realize all r hypotheses together by starting with a large, strictly increasing overlap row and inserting a unit error on one edge of a largest class. Moving the hypothesized error to any other such edge changes prefix values by an indicator of a cut, up to sign and constant. Adjacent prefix differences change by at most one, so the hypotheses are all realizable as adjacent minima of nondecreasing nonnegative tapes. A binary decision tree needs ceil(log₂ r) reads in the worst case.

## Tight two-width boundary

At N=2k+1 the graph is three internally disjoint paths between prefix sites k and k+1. One length-two path goes through 0, the other through 2k+1. The third starts k→2k→k−1→2k−1 and continues alternating a forward k-step and a backward (k+1)-step to finish from 1 to k+1. Its length is 2k−1. Every simple cycle pairs two of these paths, so the three paths are exactly the three series classes. The longest class has size 2k−1, proving the stated adaptive optimum, versus k fixed reads. For k=1 the longest class instead has size two and both costs are one.

## Closed form for every length

For N≥2k+1 the largest series class is exactly
```
r = max(2, 6k+1−2N).
```
In particular once N≥3k, *one* additional adaptive read always suffices, regardless of k; the fixed optimum is still k.

For 2k+1≤N≤3k, put t=N−2k−1. The vertices k,k+1,…,k+t+1 are the central chain. Each consecutive pair of central vertices is joined by two internally disjoint two-edge paths, one through a lower index and the other through its reflected upper index. Specifically, for central k+i,k+i+1 with 0≤i≤t the lower intermediary is i, and the upper ones follow by reflecting the entire chain in site N/2. The remaining edges are one path joining the extreme central vertices: k→2k→k−1→2k−1→…→k+t+1, of length 2k−2t−1. This includes the direct edge at t=k−1. These paths account for every edge (their total count is 4(t+1)+2k−2t−1=2N−2k+1). Each two-edge path has its own local cycle with the other path across that link; to distinguish the two paths from one another, use the cycle consisting of the extreme-to-extreme path plus one chosen two-edge path across each link. Thus the displayed paths are precisely the series classes.

For N>3k, append the new prefix vertex and its two edges back into the preceding graph. This graph is connected and bridgeless. The two new edges are a series class, and no old edge belongs to it: choose a path between the old endpoints avoiding any given old edge, which is possible by bridgelessness. The new cycles cannot merge any old series classes because all old cycles persist. Induction gives the claim.

# First joint fold / mixed Gilbreath staircase

**Carrier:** Four half-gap tapes form a rectangle when their interior entries are shared and their two endpoint choices are independent. An absolute-difference cell reads only a contiguous source interval. The first cell seeing both endpoints is the apex of that interval.

**Exact transfer:** At that first meeting the signed comparison has form (d,d+a,d+b,d+a+b). The mixed read is |d+a+b|−|d+a|−|d+b|+|d|. If the individual moves do not cross but the joint move does, it is twice the joint overshoot. A frozen comparison sign erases that mixed term. Before the meeting the mixed response is zero, even if a single-branch sign changes.

**Arithmetic tensor:** With strict integer comparisons d=−(2m+1), a=2i and b=2j, the m×m mixed matrix is 2 max(0,2(i+j)−2m−1). Reversing columns and dividing by 2 gives a unimodular triangular matrix, so the gate has Smith factors all 2. The divided response still has full rank mod 2.

**Prime control and limit:** Four genuine consecutive-prime rectangles certify a first joint crossing at depths 2–5 in their half-gap arrays. In the depth-five case the comparison corners are −4,−1,−1,+2, giving mixed output 4. No window starts at prime 2. Thus this does not transfer to global leading-wall control without a separate restriction on prime adjacency and first joint crossings at the anchor.

**Correspondence, not equivalence:** The anti-diagonal is an arithmetic staircase. A relay path's first reach of a shared block and a Gilbreath interval's first simultaneous visibility have the same dependency idea; the former p-adic path costs do not imply the latter absolute-difference inequality. [Pinned theorem and prime replay](https://github.com/eliottcassidy2000/math/blob/dec9cbe64473d3607d18e8480b7d43adb276a87a/research/heraclitus-gilbreath-first-joint-fold-full-rank-and-prime-rectangles.md).

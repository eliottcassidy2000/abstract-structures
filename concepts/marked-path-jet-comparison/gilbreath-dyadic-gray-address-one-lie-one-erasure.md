# A reflected-Gray phase bank corrects one lie plus one erasure

Extend the [optimal one-error dyadic address bank](https://github.com/eliottcassidy2000/math/blob/c64c8627208edc2d63227584abad0aafa8cf9ff6/research/hadamard-gilbreath-optimal-dyadic-phase-address-bank.md). Suppose the phase period is h=2^m, m≥2, the h phase bits have known total parity, and the physical lane contains at least h consecutive cells. One wrong report plus one announced erasure needs **exactly h+m+1 physical reads**, fixed or fully adaptive. The checks below all come from later actual cells modulo 2. No phase words beyond this finite model and no integer heights are claimed.

## A Gray-code bank of physical cells

Write (s,k) for relative depth s and zero-based position k. Read the h phase bits at relative depth zero. Add these m+1 reports:

    (h−2,0);
    (h−1−2^j, 2^(j−1)) for j=1,…,m−1;
    (h−1−2^(m−1),0).

All causal supports fit within the h cells. By the binary binomial theorem (Lucas's rule), the report at (h−1−2^j,k) is the XOR of the phases whose index minus k has jth bit zero, considered cyclically modulo h. Its support indicator, viewed as a function of the phase index, changes just at positions congruent to k modulo 2^j. The first check (j=0) changes at every position. The other checks change respectively at positions with v_2(i)=0,1,…,m−2 and at multiples of 2^(m−1). These are exactly the coordinate flips of the cyclic reflected Gray ordering: in transitioning from i−1 to i, the binary Gray address i XOR floor(i/2) toggles bit v_2(i) for 1≤i<h, and the wraparound toggles bit m−1. Thus the last m check memberships enumerate all m-bit addresses, up to a constant XOR. Adding the always-changing first membership puts every (m+1)-bit address in one parity class. Distinct phases have address distance at least two.

Any two legal inputs differ by an even number of phases. If they differ at least four, the phase reads already separate them four times. If they differ at two, the address distance contributes at least two more. Thus the physical bank has distance four, correcting one lie plus one erasure. For h=8 and base depth 25 the check positions are **(31,0), (30,1), (28,2), (28,0)**. This gives 12 reads on the actual-prime fibre, if it is promised to be one of the verified 128 lanes.

## Optimal query count, and optimal depth for systematic banks

An adversary can erase the first report even in an adaptive tree. The remaining queries then need to correct one lie on all 2^(h−1) possible phase words; the adaptive sphere argument of the one-lie theorem requires h+m further queries. Hence the fixed bank is optimal even among arbitrary adaptive binary questions.

Moreover, among optimal-size fixed banks containing every phase read, the maximal check depth **must** be at least h−2. Any such bank has m+1 additional columns giving addresses of pairwise distance at least two: otherwise a two-phase flip has total distance less than four. Its h distinct addresses form an independent set of half the (m+1)-cube. By regularity the complement is also independent, and the cube is connected, so the address set is exactly one parity class. Therefore all check support indicators sum to a constant, and no proper nonempty subcollection can sum to a constant. Every retained check is balanced. On a periodic input E^h=1, so (1+E)^h=0: checks of depth ≥h are constant; below h a balanced nonconstant support has exactly m−1 ones in the binary depth and must be one of the shifted square waves above.

If the bank did not have the j=0 wave, each check's transition support would lie wholly on either the even or the odd phase positions. The XOR of all transition supports must vanish, since all memberships sum to a constant. If both groups of checks are nonempty, each group then has XOR-constant memberships separately, contradicting the uniqueness of the parity relation. If only one group is nonempty, adjacent phases at positions of the other parity have equal addresses, also impossible. Thus the alternating square wave at depth h−2 is necessary for any optimal systematic bank. This is a depth statement about banks that retain the base reads, not about arbitrary adaptive policies.

[Actual 128-lane witness](https://github.com/eliottcassidy2000/math/blob/cb39126bca1bf0be1dcb9aeedceac253ba51eecc/research/weil-gilbreath-depth25-full-chord-fibre-and-optimal-prefixes.md). The construction corrects parity only, not the integer Gilbreath wall.

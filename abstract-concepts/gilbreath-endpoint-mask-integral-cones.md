# Integral coordinates for two agreeing Gilbreath decks

Extends [Shannon's row-word classification](https://github.com/eliottcassidy2000/math/blob/f47027120d176786dfa2069c4f866884911370bc/05-knowledge/results/shannon_gilbreath_sharp_one_spare_three_decks_20261214.md). The classification says which common masks the two endpoint deletions can report. This gives every positive integer gap vector reporting one specified mask, without a geometric hierarchy of coefficients.

Take m gaps. The common deletion-deck mask specifies strict signs s_1,...,s_k (R=+1 and L=-1), followed by ties if k<m-2. Write Y_r for absolute differences at depth r in the FULL triangle, starting with Y_0 the gap row. The union of the endpoint-deleted decks covers the full triangle through depth m-2. Thus for r<k,

    Y_r(i+1)-Y_r(i)=s_(r+1) Y_(r+1)(i).

At every depth r<k, mark its minimum endpoint: the left endpoint when s_(r+1)=+1, the right endpoint when s_(r+1)=-1. Call the value there a_r.

* If k<m-2, Y_k must be constant because the next row ties. Call its positive constant a_k.
* If k=m-2, Y_k has two entries, with no constraint comparing them. Take them as two independent positive coordinates.

All coordinates are arbitrary positive integers. Starting at Y_k, integrate the row above from its marked endpoint, adding the next row's entries as you travel away from that endpoint. Iterate. Positivity makes every prescribed strict comparison hold by construction; a constant top row makes the prescribed ties propagate. Conversely every gap vector with the common mask is recovered by this integration. In the no-tie case there are m parameters and this is an integer unimodular change of coordinates: taking consecutive differences with a fixed sign plus one named endpoint is an invertible integer operation at every integration level. With ties, the same statement holds on the relative lattice in the span of the cone.

## Exact cost and generating function

Let w_j be the sum of the gap row when one coordinate is 1 and the others 0, using the linear integration without a positivity condition to define the columns. All entries are nonnegative, and each column is nonzero. Thus the exact least span of an integer realization is Σw_j, uniquely attained when all coordinates are 1, and the count by span is

    ∏_j z^(w_j)/(1-z^(w_j)).

These are nested directed cumulative sums: in the constant-top case with every sign pointing right, w_j = binom(m,j+1) by the hockey-stick identity. Turning one row reverses just that summation. For instance m=5 with (R,L) then ties, the minimum rows above the zero tail are Y_2=(1,1,1), Y_1=(4,3,2,1), Y_0=(1,5,8,10,11). The three weights are (5,10,20), so the minimum span is 35; the cone itself has exactly three positive integer coordinates. In contrast, (R,R) then ties has weights (5,10,10), minimum 25. Both have the same number of free coordinates, but the turn in the middle changes the cost.

The marked endpoint is the information that makes the integration reversible, as in Ferrers-style cumulative sums. No claim is made that these integer gaps occur in prime blocks.


## Extremal turn patterns

Fix the depth, the marked minima and the sorted terminal row. The sorted output of one integration is the marked minimum followed by that minimum plus successive prefix sums. Increasing input order minimizes every prefix sum, and decreasing order maximizes every prefix sum. Both extreme prefix-sum maps are monotone under componentwise comparison of sorted inputs.

Iterating gives componentwise least and greatest sorted gap rows. Alignment of all successive integration directions attains the least row, and alternating directions attain the greatest. Traverse the terminal row in the respective optimizing order. Indeed the new row strictly increases away from its marked minimum; changing the direction for the next integration reverses exactly the list being summed. Thus alignment minimizes and alternating turns maximize span, largest gap, and every order statistic simultaneously. Every wrong turn across a strictly monotone row of length at least two strictly worsens the associated span extremum. Equal terminal entries make the first choice immaterial. This also extremizes the minimum integer realizations, whose coordinates are all ones.

Compare [the sharp endpoint-height budget for a pure direction](https://github.com/eliottcassidy2000/math/blob/626101806c8f0bc32dadbd04f1325c2ba12982ff/research/hadamard_gilbreath_left_run_simplex_height_20261214.md).

## Extension to arbitrary strict rows: use a minimum, not an endpoint

[Signed partial sums give an integral inverse](https://github.com/eliottcassidy2000/math/blob/77210675b04e500be242ca39c692336d3ffaee9a/research/gilbreath_arbitrary_strict_mask_integral_inverse_mixed_minima_20261214.md): compute the signed cumulative walk of the child row, subtract its minimum, and add the chosen parent minimum. Every positive integer list of marks realizes the mask exactly once. The marked minimum can switch slots, producing a piecewise unimodular, rather than globally monotone, cost map. On LLLL / RLL / LL / L, all-one minima cost 33, but changing one interior minimum from 1 to 2 gives the exact optimum 31. This is why the endpoint-product formula above cannot be applied to arbitrary masks.

# Near-regular unsigned triangle decks: exact vertex-parity repair

The [odd regular deck theorem](https://github.com/eliottcassidy2000/math/blob/3be30a4b40678fbaa32d71f6238cdb78af185b20/research/tournament_regular_unsigned_triangle_deck_distance_four_erdos_20261214.md) gives minimum flag distance four. Even near-regular tournaments of size n=2m≥4 have only distance two even with their **labeled** outdegrees known. The lost distance can be restored by n−2 individual parity tags, exactly; a different, compressed linear read uses logarithmically many bits.

## Two shore sums, not individual vertex sums

Let H and L have the m vertices of outdegree m and m−1, respectively. Let c_v be the number of cyclic triples through v and h_v its number of outgoing arcs to H. Counting arcs from its out-neighbor set to its in-neighbor set gives
[
c_v=(m-1)d_v+h_v-\binom{d_v}{2}.
]
The sum of h_v over v in H is binom(m,2), since those arcs stay in H. Thus the sum of c_v over H is constant. The total number of cyclic triples is binom(n,3)−Σ_v binom(d_v,2), also constant; the sum over L is therefore constant too.

Distinct decks of the same degree labels have even distance. If two differ in two flags, they remove one triple and insert another with the same number of vertices in each shore. Their modulo-2 vertex-incidence difference is precisely the indicator of their symmetric difference (nonempty, with even cardinality in each shore).

## Exact number of individual tags

Supply the parity of c_v for every vertex except one in each shore. Then a pair of decks at flag distance two cannot agree on the tags: its incidence discrepancy would have to be supported on those two omitted vertices, which cannot give even cardinality separately in both shores. Minimum distance within a fixed side-tag value is thus at least four. A decoder can enumerate at most the candidate single flip and/or the possible erased values allowed by 2s+e≤3, using the fixed degree sums and parity tags. For one wrong flag and no erasures there is a direct read: the total flag weight gives the sign of the error, the H-incidence sum gives the number of H vertices in the erroneous triple, and the marked incidence parities give precisely its retained vertices. Fill in the omitted vertex of either shore only when the resulting triple needs it.

Conversely, if two vertices in one shore are omitted there are two distinct decks at distance exactly two with parity difference just at those two vertices. Start from the sharp regular pair in the linked proof of order n+1, with reversed cyclic triangle a₀,a₁,a₂ and complementary mixed-contact outsiders x and y. Delete y: the only two changed flags are {x,a₀,a₁} and {x,a₀,a₂}, and a₁,a₂ are both low because both beat y. Delete x instead: the changed flags are {y,a₀,a₁} and {y,a₀,a₂}, and a₁,a₂ are both high because both lose to x. In either case the degree labels remain the same between the two boards. Relabel within the shores as needed. This proves n−2 is necessary **for individual tags** and simultaneously proves the unaugmented distance is exactly two. The two deletion constructions were checked for 52 boards/choices, covering even n from 4 through 54.

## Compression if the tags can be linear combinations

Label the vertices by distinct elements t_v of F_(2^r), where r=ceil(log₂ n). Transmit the three field sums
[
\sum_v(c_v\bmod2)t_v^j,\qquad j=1,3,5.
]
Together they cost at most 3r bits. For fixed labeled degrees the only potentially confusable distinct decks at distance less than four differ in two flags. Their nonempty symmetric incidence difference has even size d≤6. Equality of the three power sums gives equality for the even powers by squaring, and parity gives the power zero. In particular the difference has all power sums from 0 through d−1 zero, contradicting the invertibility of the Vandermonde matrix on its distinct labels. This compression works for **any** fixed labeled degree sequence. For linear tags in the near-regular case the same-shore deletion witnesses require the tag-column vectors to be distinct within each shore, so at least ceil(log₂ m) bits are necessary. The exact optimal linear sketch size is not claimed.

**Output and scope.** With the parity data trusted, the recovered unsigned deck determines every induced labeled Hamiltonian-path count by [the interval-reversal theorem](https://doi.org/10.1016/S0012-365X(03)00244-9) and the maximal-run reversal bijection. It does not recover all old arrows. This differs from the newer noise models where the newcomer reports, rather than the existing triple deck, are noisy.

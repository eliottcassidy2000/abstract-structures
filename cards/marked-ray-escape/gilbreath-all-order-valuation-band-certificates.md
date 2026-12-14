# Valuation bands price exact frozen-chart certificates at all orders

Start with the [precision-to-color law for pairs](https://github.com/eliottcassidy2000/math/blob/7c197dabf807282c5cc040f8d31319f6f734b94b/research/gilbreath_pair_certificate_sharp_precision_chromatic_bound_20261214.md) and the [pure carry construction](gilbreath-pure-carry-overlapping-binary-slots.md). Fix a reference sign board. A certificate reads some signs on that board and must give the same answer on every completion. This is a certificate for the signed Pascal polynomial, not for realizability of the completions by consecutive primes.

Work mod 2^(K+2) with even source weights as in the pair paper. Write p_g for prefix valuation and s_g for suffix valuation on half-source values (minimum over output coordinates if applicable). Read and pin the compulsory singleton gates; equivalently fix their toggle coordinates to zero. Every other gate has p_g+s_g≥K. Define two clipped coordinates P_g=min(p_g,K) and S_g=min(s_g,K), including when the untruncated valuation is infinite.

For an active monomial of degree d≥2, listed in path order from u to v, some output coordinate has valuation
`1+d+p_u+Σ b_i+s_v^(coordinate) ≤ K+1`,
where the bridge valuations b_i are nonnegative. Thus p_u+s_v≤K−d. Both endpoint estimates follow:
`P_v−P_u ≥ d,   S_u−S_v ≥ d`.
For the first, P_u=p_u and P_v≥K−s_v by the silent-singleton inequality. The second is its time reverse. In particular the direction of any active monomial cannot be recovered by a score census that forgets which gates are the endpoints.

Now put gates into q=1+floor(K/2) bands by floor(P_g/2). Each band is an independent set for the **whole interaction hypergraph**, not just for pairs: a supported monomial cannot fit in it. Consequently the heaviest band may all be left unread, and the other bands plus compulsory gates certify *every output coordinate* at the reference board. This is an absolute weight-saving guarantee, not a relative LP approximation; it extends the color construction without assuming higher interactions contain a surviving pair. The maximum guaranteed unread fraction 1/q is sharp: the pair paper realizes a unit-weight K_q after compulsory gates, and any valid unread set then has size at most one.

More generally an interval of w consecutive P levels supports no interaction of degree ≥w. One can discard the heaviest width-w band if only such high-order constraints remain, or solve the remaining degree-<w constraints within each candidate band and choose the greatest surviving weight. The same recipes work in reverse with S, or for a rectangle narrow on either coordinate. For a fixed frozen target there is no assumption that reads can adaptively apply XOR: these are individual sign certificates. The marked K4 distinction between the 00 and 11 sheets is still needed when two signs span separate bands; no cancellation between bands is inferred.

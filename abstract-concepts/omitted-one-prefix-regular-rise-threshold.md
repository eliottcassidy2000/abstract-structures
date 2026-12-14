# Power-law profiles give a general stopping scale for the pair-guard prefix

Extend [the convex anti-diagonal argument](https://github.com/eliottcassidy2000/math/commit/20051a49bbaef589692c3e0a2e1db0e7d956da93). For increasing weights w_i=a+d(i−1)^α with α>0 fixed and R=a/d tending to infinity, the first optimal unrestricted support size for omitted-one pair guards is

    k_min ~ [(α+1)R/α]^(1/(α+1)).

The finite-packet optimum is this first crossing capped at its number of sites. The case α=1 is the familiar sqrt(2R) scale, and the exponent changes with the actual profile rather than with the parity of the matching.

Let S_k=2M_k and G_k=(k−2)(S_(k+1)−S_k)−S_k as in the linked proof. The opposite-rank convolution decomposes exactly as a²k plus 2ad Σ_(j=0)^(k−1)j^α plus its quadratic-in-d convolution. The first part contributes −2a² to G. The linear part contributes

    2ad [(k−2)k^α − Σ_(j=0)^(k−1) j^α]
       = 2ad [α/(α+1)] k^(α+1) + O_α(ad k^α).

Balancing this term with −2a² gives the stated scale.

For completeness the quadratic-in-d convolution is O_α(d² k^(2α+1)), and its first difference is O_α(d² k^(2α)). The latter follows by monotonicity and summing the nonnegative increments of j^α against a factor at most k^α. The odd central correction and its contribution to G satisfy the same error bound: near the midpoint both successive differences are O_α(d k^(α−1)). At the stated k scale the quadratic error is o(a²) because d k^α/a=O(1/k). Thus at (1±η) times the stated scale, G has opposite signs for any fixed η>0 and all sufficiently large R. Its monotonicity proves the unique crossing claim. This is a deterministic weighted certificate, not a claim about prime-gap spacing or unrestricted Erdős #25.

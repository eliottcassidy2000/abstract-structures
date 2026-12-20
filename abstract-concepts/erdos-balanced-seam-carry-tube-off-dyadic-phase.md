# Off-dyadic radius in the balanced-seam carry tube

Work in the same reference four-label carry law as [Neményi's dyadic second term](https://github.com/eliottcassidy2000/math/blob/280c441d2a4dcc243f88f536e84886d286a32701/research/nemenyi-erdos-balanced-seam-full-tube-second-term.md). Let T_h(a) have radius a·2^(−h), 1≤a<2. Denote the two inward distribution functions by F and G, with F(t/2)=(3/4)F(t) and G(t/2)=G(t)/2 as in [the two-row formula](https://github.com/eliottcassidy2000/math/blob/9dd1d10ebd3c842040a67e31a7ad8c93de9b3cb9/research/erdos-omission-four-label-all-dyadic-seam-two-profile-law.md). Set f(a)=(4/3)F(a/2), g(a)=2G(a/2), and set

    J_a = F(([0,3+a] union [6−a,6+a])/8),     K_a = J_a + F(a/8),

where F(interval set) means probability under F, with a union rather than addition if the intervals touch or overlap. Then for each fixed a,

    μ(T_h(a))/(3/4)^h = (1183/4374) f(a) h
      + (91/1458)[−(86/3) f(a) +(18/7) g(a)]
      + (64/27)[(13/18) J_a + (91/108) K_a] + o(1).

Indeed the shallow windows (minimal depth ≤h−2) remain disjoint, since their centers live on a grid whose spacing is at least 4 radius-units before multiplying by a. Their F and G masses each rescale by f and g, respectively, relative to a=1; this follows by applying the exact profile law one level up and using the two scaling identities. The dyadic second-term sums now give the shallow term in the formula.

At each fixed ladder anchor, the deeper centers in signed units are 0, 6, 3, 3/2, 3/4, … . Since a≥1, their thickening is [−a,3+a] union [6−a,6+a]; at a=3/2 the two components meet. The shallow centers of that ladder start at distance 12 and do not meet these closer pieces. Other ladders stay outside a sufficiently small fixed-anchor neighborhood. Incorporating the opposite side, and the double ladder at 1, gives exactly the J_a and K_a terms with the unchanged fixed-anchor coefficients of the dyadic proof. Dominated convergence is valid: the omitted tails are contained in the dyadic tails one scale up, with normalized mass uniformly O((2/3)^k) after retaining the first k anchors, while both terminal endpoints have normalized mass o(1).

At the merger phase a=3/2, the carry matrices give
    F(3/4)=708/832, G(3/4)=140/192,
    F(15/16)=50224/53248, F(3/16)=25488/53248.
These are finite cylinder sums from starting rows (0,0,0,6,1,0) and (1,0,0,0,0,0). Thus
    μ(T_h(3/2))/(3/4)^h = (5369/17496) h + 23257/8748 + o(1).

This is the tube of the exact-balance closure under the reference carry law, not a result on the unrestricted Erdős problems.

# Pair guards: the two-omission boundary works for every k

Extend [Shannon's Kneser inverse for the fifth cap](https://github.com/eliottcassidy2000/math/commit/4212530a2bd82274bcc31d33b4bde068fa15f5d0). For pair guards on k-sets, the proposed universal cap is 1/(k+1). It gives exact fractional saturation for all packets with at most k+2 sites, for every k>=3. This does not settle packets with more sites.

Normalize total weight to k+1 and require 0<=x_i<=1. Pad with zero sites to N=k+2 (a zero edge capacity cannot belong to any positive dual clique). The Kneser inverse in the linked proof gives the complementary k-clique weight for pair i,j as

    [2W/(N−2) + (N−5)x_i x_j − (x_i+x_j)(N−1−x_i−x_j)]/(N−3),

where W=Σ_(i<j) x_i x_j. Since Σx_i²≤N−1, we have 2W/(N−2)≥N−1. On the unit square the competing expression B(x,y)=(x+y)(N−1−x−y)−(N−5)xy is increasing in each variable: its x derivative is N−1−2x−(N−3)y≥0, and symmetrically for y. Its maximum is B(1,1)=N−1. All weights in the inverse are therefore nonnegative. Strict inequality in the quadratic moment bound gives every clique positive weight, whenever there are no zero sites; at fewer sites use the padded argument.

The cap is sharp as a uniform statement even on this restricted packet size, since k+1 distinct nearly equal weights violate the one-omission identities just above 1/(k+1), as in the linked proof. This closes all cases through two omitted sites, leaving larger packets and unrestricted Erdős #25 separate.

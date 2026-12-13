# Collapse dense replicas before pricing pairwise ownership

Inputs: [one-owned-gcd certificates](congruence-single-owner-implication-certificate.md), [conditioned tail budget](https://github.com/eliottcassidy2000/math/commit/c3df7a21715148f2fca8aa4d7406b4f07a80e42a), and [non-summably-repairable cliques with density](https://github.com/eliottcassidy2000/math/commit/975d16c06aa030490dbe5b670ed920f01209c79c).

Consider a family of delayed congruence classes with undelayed cylinders C_i and activation T_i≥m_i, each finite. Replace it by envelopes E_j, each a finite union of congruence classes, with these properties:

1. Every C_i is contained in at least one E_j.
2. Every E_j lies inside the Haar closure **in measure** of the union of finitely many available C_i: for every η>0 there is a finite set of rules with Haar mass of E_j minus their union <η. The rules need not all be contained in E_j.
3. The union of all but the first J envelopes has upper natural density tending to zero as J→∞ (or upper logarithmic density if one seeks only logarithmic density).

Then the delayed union has the corresponding density, independent of the delays, and it equals the undelayed Haar mass. For a finite head of envelopes, choose finite witnesses for each; the missed union is a finite-cylinder set with density equal to its Haar mass, and the finite activation prefixes have no effect. The tail is controlled by (3). In Haar space, (1) gives one containment, and (2) gives the reverse up to a null set.

## A hybrid useful when only part of the board collapses

Some rules may satisfy this envelope criterion while the remaining rules have a conditioned ownership certificate. Then apply ownership to the remaining tail **on each surviving class after a finite envelope prefix**, treating these envelopes as already rejected. Both assertions need to be kept separate: the tail of the envelopes is small by (3), while for the ordinary rules require that the class-average of (1+2B_z)β_z tends to zero along the chosen prefixes, now including both the finite envelope cylinders and the finite head of ordinary rules. A fixed finite envelope prefix can be replaced by actual activated hits at an arbitrarily small loss in density using (2), so the finite-prefix second moment applies without imagining new physical rules. Finite-prefix quotients preserve gcd ownership as in the original proof. Conversely, just knowing that the ordinary family has a density does not guarantee that its union with the exceptional one has density: the conditional tail bound or sufficient replacement information is what pays for overlap.

This separates two proof moves for Erdős #25. Fill an envelope by a finite witness in measure when replicas are redundant; only charge pairwise intersections among the genuinely unresolved rows. The shell examples use E_j={v₂(n)=j, n divisible by at least one base modulus}; their upper tail is contained in multiples of 2^J. The criterion does not show that arbitrary congruence data admit such envelopes.

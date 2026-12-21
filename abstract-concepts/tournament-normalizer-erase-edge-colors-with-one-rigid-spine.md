# A single rigid spine replaces edge colors in the tournament normalizer clock

This extends the [colored Recamán-clock normalizer construction](https://github.com/eliottcassidy2000/math/blob/4011d2d8a02ae991a63219f3216b6a91f2684323/research/weil-recaman-tournament-normalizer-halting-variant.md). The ambient tournament is uncolored. One fixed vertex subset is still named, and the moving partition remains an external mark. No ordinary finite-group automorphism compiler is obtained.

Let K be the manuscript's computable locally finite odd-order-element group, and S a computable transversal of nonidentity inverse pairs. Use a computable enumeration of its elements and representatives. Make copies P and Q of K, plus one copy W_s of K for each s in S. Within every copy choose the same uncolored right Cayley tournament from S, invariant under left translation. Orient between copies by these rules:

* P_x -> Q_y iff x=y.
* P_x -> (W_s)_y iff x=y.
* Q_x -> (W_s)_y iff x=ys.
* Between distinct W_s, orient uniformly by the order of representative indices.

Every missing direction is the reverse. Now add a named subset A=(a_0,a_1,...) ordered transitively as omega. Assign distinct anchor indices to P, Q, and W_s. A nonanchor vertex points to exactly one anchor, namely the index of its copy, and loses to every other anchor. All arcs are computable and there are no edge colors.

An automorphism preserving A as a set fixes every anchor since the order type omega is rigid. It therefore preserves every copy. The P-to-Q diagonal forces the same permutation f of K on P and Q, and the P-to-W_s diagonal forces f on every W_s. The Q-to-W_s incidence then gives f(ys)=f(y)s for all y,s. As this also holds for the inverse of s, iterating (or evaluating at 1) gives f(y)=f(1)y. Conversely every common left translation preserves all internal and external arcs, including the anchor arcs. Thus the stabilizer of the single spine acts exactly as K on the base copy P.

Record the subgroup partition on P alone; all setup layers and the spine are fixed as part of the ambient construction. Among spine-preserving automorphisms, preserving the partition into H-orbits is still precisely the normalizer N_K(H). Therefore releasing the distinguished H-block, then replacing the partition by the new orbits, reproduces the original clock without any edge colors. The ambient structure and spine are independent of the machine. A finite factor product works the same way with a finite transitive spine. The remaining variant is to make the spine intrinsically recognizable, rather than named, and then separately remove the moving partition reset. These are not required for the relative normalizer statement proved here.

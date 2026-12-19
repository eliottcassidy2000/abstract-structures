# When do named-page covariance signs survive every positive reward?

Continue the [exact alternating-component formula](moonshine-named-page-covariance-exact-alternating-components.md). Let a,c be two distinct named pages, whose competition graph L is the line graph of the spine. Assume the underlying page activities w_i are positive, so varying each reward z_i>1 allows x_i=w_i(z_i−1) to range independently over positive reals.

Then:
- with no path between a,c, covariance is identically zero;
- if all induced a–c paths have the same parity, covariance has that strict sign for every positive reward;
- if two induced a–c paths have opposite parity, both strict signs occur, and some strictly positive reward vector gives covariance zero.

Indeed, in each surviving connected induced bipartite set S of the switching expansion, a shortest a–c path is induced in S and hence in L. Its parity is the alternating-component sign. This proves the first two assertions, since every induced path itself contributes a strictly positive magnitude. For the converse fix one induced path P. Give all vertices of P activity 1 and let all other activities decrease to zero together. At zero, the only connected subset of P containing both endpoints is P itself. Thus the switching numerator tends to exactly the sign of P (the remaining independence factor is 1). By continuity its strict sign holds already for sufficiently small *positive* outside activities. Repeat on the opposite-parity path, and use continuity along the segment between the two positive activity vectors. The same proof works for any competition graph in the independence-polynomial model, not just a line graph.

**A triangle with two attachments already reverses.** Use a triangle on vertices u,v,w and two pendant edges a at u and c at v (five spine edges total). In the line graph, going by uv gives the induced path a,uv,c of length two. Going by uw,wv gives the induced path a,uw,wv,c of length three. Thus a triangle can already support a reversal when the named edges sit on separate attachments, even though a triangle *alone* cannot. This supplements the five-cycle common-reward example: the criterion here is for independent named rewards and does not assert a common-reward reversal on every such spine.

The exact invariant is parity of the induced marked routes, not bipartiteness of every nearby piece or the parity of one shortest route.

# The Petersen disjoint-arc read is a four-phase clock

The [three-to-five arc read](https://github.com/eliottcassidy2000/math/blob/a22ffcddeb590264a94224df822f3f070b1b88c5/research/fermat-cubic-parity-petersen-metagraph-cut-cycle.md) compares pairs disjoint from one marked arc. Let D be this binary operator on all arc flip masks of n labeled vertices, n>=3. This is Kneser adjacency K(n,2) over F_2; at n=5 it is Petersen adjacency.

Write m=binom(n,2), B for the unoriented vertex-edge incidence matrix, 1 for the all-edges vector, and J=11^t. Over F_2 the exact identity is

    D = I + B^t B + J.

In each entry this keeps exactly disjoint pairs: self pairs cancel I and J because the incidence overlap is 2, while adjacent distinct pairs cancel B^t B and J. The full table is:

    n mod 4    kernel                                     rank
       0       zero                                       m
       1       cut space                                  m-n+1
       2       span(1)                                    m-1
       3       cut space direct sum span(1)               m-n

For odd n, BB^t=I+J_vertex, acting as identity on even vertex sets. Thus cuts im B^t split off from cycles ker B. D kills cuts since their edge parity is even, and acts on cycles as I+J. The all-edges vector is a cycle, with odd edge sum iff n=3 mod 4. This gives an involution at n=1 mod 4, and a projection killing precisely 1 at n=3 mod 4.

For even n, BB^t=J_vertex, so (B^t B)^2=0; also (B^t B)1=0. Hence D^2=I+(m mod 2)J. At n=0 mod 4 this is an involution. At n=2 mod 4 the all-edges vector lies in the kernel, and D^2 is the identity on the even-edge-sum subspace, proving the table. In particular for n=6 the direction lost is global reversal; for n=7 that same direction disappears *in addition* to all cuts, while n=8 loses nothing. The resulting ranks at n=3,...,13 are 0,6,6,14,14,28,28,44,44,66,66, checked by direct binary elimination.

**Minimal natural repair.** Keep the vertex parity vector Bx at odd n to recover the cuts; n=3 mod 4 also needs one global edge parity bit. At even n=2 mod 4 that global bit alone recovers the missing direction. The global flip is physically the tournament complement at fixed labels, so the extra bit carries a real choice. These are exact labeled linear reconstruction statements, not an invariant of unrooted tournaments or a Hamilton-path formula. Compare the [separate marked Petersen response](https://github.com/eliottcassidy2000/abstract-structures/blob/f76587879fb1edec735cb3543811a2a01a73fe82/abstract-concepts/petersen-three-cut-diagonal-boundary-response.md), which reads terminal cuts with real conductances rather than arc flags.

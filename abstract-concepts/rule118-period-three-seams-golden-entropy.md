# The spatial language of Rule 118's three-phase seams has golden-ratio entropy

[Fermat's single-impulse solution](https://github.com/eliottcassidy2000/math/blob/7a1c8bd427980ac31a49c6418286a76a755501bc/research/fermat-rule118-single-impulse-stationary-seam.md) and [Lagrange's hidden seam latch](https://github.com/eliottcassidy2000/math/blob/88298fc1da467caa2b57dcfb3d0f49f6ed119de7/research/lagrange-rule118-universal-right-half-and-one-site-latch.md) concern particular histories. Here is the exact spatial language of **all** bi-infinite diagrams with temporal period dividing three. This does not assume a finite seed converges to such a diagram.

For three-bit temporal words a,b,c at consecutive sites, the compatible triples satisfy

    b_(t+1 mod 3) = (1-b_t) if c_t=1, otherwise a_t OR b_t.

Make a directed graph on the 64 pairs ab, with an edge ab→bc exactly when these three tests pass. Prune vertices with no incoming edge or no outgoing edge repeatedly. This leaves the isolated 000/000 loop and one 12-state strongly connected graph. Its whole edge list is this display and its two cyclic **time** rotations:

    101/110 → 110/011  or  110/010
    110/010 → 010/110  or  010/010
    010/010 → 010/110
    010/110 → 110/011

The new terminal 110/011 is the rotation of the initial 101/110, so the repeat advances around a three-clock. Each advance has length 1, 3, or 4, with exactly one path of each length. The intermediate vertices are disjoint between advances; in particular this is not counting multiple parses of one marked diagram. The finite check is reproducible: loop a,b,c=0..7, take bit t as temporal phase t, test the displayed relation for t=0,1,2, form 8a+b→8b+c, then delete vertices having either degree zero in the remaining graph until no further deletion occurs. This is necessary and sufficient for membership in a bi-infinite path.

For the nonzero component put p(z)=z+z³+z⁴. The closed-walk determinant is 1−p(z)³ by eliminating the internal paths between the three marked states (or by grouping rooted cycles into returns through the marked states). Thus the number of labeled configurations of width N on the spatial ring that repeat after three time steps is

    1 + [z^N] z d/dz {−log[1−p(z)^3]},  N>=1.

The exact exponential rate is φ=(1+√5)/2 because the positive Perron root solves λ⁴−λ³−λ−1=(λ²−λ−1)(λ²+1)=0. This gives the same entropy log φ as the Zeckendorf no-adjacent-ones language, by a different exact seam coding. It does not assert a sitewise conjugacy. Except for the all-zero diagram, the temporal period is exactly three: all states on the component use only words of weight one or two. The three advance types have space-time averages 2/3, 5/9 and 1/2 (count the second word of each entered state). Hence nonzero diagrams with a limiting spatially averaged density have density between 1/2 and 2/3, with both endpoints realized by repeating an advance type. The closure admits intermediate densities by varying their frequencies.

This identifies a golden-ratio complexity in the stationary temporal seam despite the simple three-tick clock. It does not prove any Rule 30 prize assertion, or global finite-seed stabilization for Rule 118.

# Ternary decision-tree capacity can fail in the Paley carrier

**Carrier:** One unknown residue mod an odd prime, queried by the three colors χ(x−z). Zero identifies the query point, so the information capacity at depth d is 2^(d+1)−1 rather than 3^d.

**Obstruction:** At 61 the first branch may be taken as the 30 squares. The second query is, up to square scaling, a square center or nonsquare center. Either produces a 15-candidate child with three queries left in a putative five-query tree. All its balanced 7/7 splits have a child that cannot realize a perfect depth-two tree. So five is impossible and six works. This is the first exception, and the only one through 257. It occurs in a Paley graph (61≡1 mod 4), not a tournament.

**Transfer:** The exact depth for independent shifted Tate reads at level 61^j is 6j, not the information-counting 5j. Marks enforcing linked basis changes are a different experiment. The capacity argument is reusable: at saturation every node must be maximally balanced, so a small structural subtree certificate can rule out an information optimum even when the total number of leaves looks sufficient.

[Proof, certificate and replay](https://github.com/eliottcassidy2000/math/commit/38e0d15ac332bc1549adc382166453b7a3599604).
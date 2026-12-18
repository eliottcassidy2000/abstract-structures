# Square-sum edge clock: a real Euler switch and invisible port choices

[Proof and exact finite replay on math/main](https://github.com/eliottcassidy2000/math/blob/e2ee47edbbb33ae3dc9b11039c2fa3e0d8723194/research/henriksson-square-sum-25-edge-clock-odd-square-bracket-ports.md).

The archived 12-site (3,4,5)-component forest changes to (4,3,5) edge counts through the one-neighbor births at labels 16,17,18. All three attached edges have square sum 25. In the full Q25, deleting leaf 18 forces a unique 24-cycle. At site 7 its incoming and outgoing edges and the leaf edge have levels 9,16,25. The directed edge register supports a 2x2 orthogonal switch with determinant 1-tz+tz^24-z^25. At t=3/5 its other amplitude is 4/5. A site Hamilton cycle cannot encode the move, but the edge-incidence clock can.

The exact {2,3,11} odd-square bracket first contacts give a three-way audit: 2--7 is the switch input, 11--14 survives elsewhere, 3--6 is excluded from the forced cycle but can be used as an alternate tap at site 6. One may change the labeled interface without changing the Euler polynomial. Two taps give det(I-zU)=(1-tz)(1-uz)-z^24(z-t)(z-u), symmetric in the two port parameters. When transferring to integral comparison models, retain edge ancestry and port marks alongside the spectrum, rather than substituting a numerical echo for a map.

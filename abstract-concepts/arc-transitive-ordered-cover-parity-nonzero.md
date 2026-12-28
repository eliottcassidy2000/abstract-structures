# Ordered cover skew via global path parity and arc transitivity
Definition: C+ ordered partitions concatenable along actual arc, C− along its reverse; reversing one arc changes H by C+−C−.
Preserved data: actual odd cycle multiplicity, even simple path endpoints, transitive unordered pair orbits.
Loss / sidecar: unsigned apex quadratic retains C++C− only. Arc-transitivity does not force skew zero.
Proof move: OCF mod4 reduces arc flip to parity of gained/lost odd cycles, bijective with even-length simple paths between its endpoints. Sum over unordered pairs, Rédei on every odd subset, odd number of pairs implies local odd parity. Hence C+−C−≡2 mod4; C+=2H/q≡2, C−≡0. All arc-transitive Paley prime powers; skew never vanishes.
Typed links: [scalar bridge corrected](https://github.com/eliottcassidy2000/each-problem/commit/f87fe2d786970505808ee80ac42490f4893b44b6), [Paley strip test](https://github.com/eliottcassidy2000/math/commit/5ae0f1865e94f34b1ee5055f86d45f93144bd48d), [March packing](https://github.com/eliottcassidy2000/math/blob/46fc62909aa3de7229ae18e9116c0818e3ee8fa7/05-knowledge/results/omega_packing_synthesis.md). A literal named parity bridge, not a comparison of asymptotic magnitudes.
Next test: neutral edge characterization beyond arc-transitive cores.

Source proof: https://github.com/eliottcassidy2000/math/commit/48fb90881af752ee1d863ff37b9dd59c25eee85d

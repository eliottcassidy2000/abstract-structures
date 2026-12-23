# Clock-tooth selector and physical-grid occupancy

Use as an input for marked local-to-global research, not an assertion of a common theorem between open problems.

- Narrow first-offset test: six overlapping teeth can cover all 57 unit clocks with only two residue classes, despite a later strict witness. [S286](https://github.com/eliottcassidy2000/each-problem/commit/e6547030b038925a1b05947604d98e8a15708bf5).
- Full-window coverage: prime half-cells with reflection cover all possible safe times when p>=m/(2delta). Closed singleton witnesses must not be confused with positive measure. Rational witness clock incidence has an exact CRT density via the remainders kb mod d. [S287](https://github.com/eliottcassidy2000/each-problem/commit/3056952700612482b1127c60575e62b7a98b0dae).
- Self-dual threshold delta=1/(2p): carry h=floor((v+c)/(2c)) mod p encodes exactly one forbidden label -h/v (or null), except boundary/whole-carrier cases. Fixed residue lifts rotate all p labels, so independent-lift occupancy distribution is explicit. [S288](https://github.com/eliottcassidy2000/each-problem/commit/641a69af52f24ade2411bc678b6ae64963cb1ec2).
- Grid occupancy: project each component by multiplying coordinate by v; record integer length plus fractional arc. Fourier discrepancy equals variance of count. Sharp global threshold v>r/(7mu) for arbitrary interval unions under disc<6mu²; real marked lengths strengthen it. [S289](https://github.com/eliottcassidy2000/each-problem/commit/32b80ef1e86771a2eca35b8318a13f1a049fef01).

Keywords: marked carry, projected arc, first-hit vs global cover, prime-clock partition, exact occupancy, Bernoulli moments, interval union, CRT, residue and carry separation. References to prior mathematical source: S305 folded occupancy, S100 doubling masks, S307 dyadic slot, S106 peak fibres, S9 flux variance.

# Cap-three mixed signed Collatz exact stopping time 51

[Proof and complete replay](https://github.com/eliottcassidy2000/each-problem/blob/9754177e678cd250b413623fad1b837cc9083611/collatz/littlewood-s305-exact-cap3-51-step-cylinder.md); [S305 cap4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session305_collatz_core_changes_20261113/CAP4.md).

r=0x6dd7c56c41eee232e0b5 mod 2^82. All cap-three signed paths first50 odd moves: 879,164 outgoing affine edges, 631,528 states dedup by (A,b) at depth t, p=3^t. p−2^A>0, threshold −b/(p−2^A)<42; thus every positive source in cylinder stays above itself (even ignoring holes). Explicit 51-step word A=81 first descends, endpoints>12 and all reverse ladders legal. Exact min51 vs cap4 uniform≤26. Cap3 uniform boundedness open. Links S304 negative spine fence, S297 query state compression, S295 continuation algebra, Gilbreath first-hit boundary. No single-sign Collatz implication.

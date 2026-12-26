# Tournament–prime–torus dictionary and the four-site orientation sidecar

The user asks for literal common structures, not equal numbers only. The [heterogeneous triple classification](https://github.com/eliottcassidy2000/math/commit/341378ec267f83185e457b349ba5b23c404a966f) and [all-order prime routing](https://github.com/eliottcassidy2000/math/commit/47269bed86c8db3f25a08f04a8d051ff728c12f4) give one:

* Arc i→j becomes divisibility p_i|v_j, v_j=product of predecessor primes, and radius 1/(2p_j).
* Each pair mass is constant across phases. A surviving Fourier mode with literal support S exists exactly when the induced tournament T[S] has no source. Therefore joint mass on W is constant iff its tournament is transitive.
* Named three-site mass-sensitivity reads the cyclic-triple hypergraph. The [C3 structure theorem](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf) says its realizations differ by interval inversions; reversing each maximal interval-run is a bijection on Hamilton paths, so the named triple observer determines H.
* Full exact support (rather than any surviving marginal mode) gives an extra **four**-site source marker. [Four-site sufficiency](https://github.com/eliottcassidy2000/math/commit/65f988da3863270ed4646e9eb4eec7cbb6a73091) determines all supports, pins linear-node cyclic-child orders, and gives exact labeled residual factorial and converse factors using the strong modules tracked by [Crew–Xing](https://arxiv.org/html/2612.22553v1).
* [Even full support fails to decide blue](https://github.com/eliottcassidy2000/math/commit/4b65671186fdca79eb0539963683a3a1cb257af6): Q=C3[TT1,TT2,TT3] and Q* have identical supports but are not self-converse; Q→Q* and Q→Q give a blue/nonblue pair with fixed linear order, and a 14-site cyclic wrapper makes both strong.

The exact role of three versus four is retained named relations, not a dimension coincidence, and the actual prime-speed construction may use exponentially large speeds.

## Higher path homology and refinement

[All-m signed-split cochain](https://github.com/eliottcassidy2000/math/commit/5406c6fff989d295eb6788978252320a6d8fd615): for C3[TT_m,C3,C3], the distinct-vertex signed split cycle in degree m+3 is primitive at every m. The 32-row integral cochain on the two-C descending chart lifts by preserving one named C descent. Every illicit extra gap costs two letters, so a single deletion cannot erase its witness. This is an actual integral statement, not an extrapolated Betti census; standard regular paths with nonconsecutive repeats give a different answer. The [sparse rooted degree-one bank](https://github.com/eliottcassidy2000/math/commit/fd494b4d10381a825b41aa8c425cc8d575719062) deliberately lacks this higher sidecar.

## Related arithmetic closures

[Palindromic Collatz half-word two-swap exclusion](https://github.com/eliottcassidy2000/math/commit/f9c07e5ca7e96023223b54bdf8612a99147af354): smooth-normalized carry difference cannot absorb 2^m+3^h after at most two adjacent swaps. [Geometric-scale homogeneity](https://github.com/eliottcassidy2000/absolute-shtuka/commit/ea8c0946546947f566b8e44ba73f14c0ffb85432): N+1 samples on a sufficiently high-order multiplicative ray suffice to detect a literal return and extract homogeneous pieces, distinct from the arbitrary-scalar ND+1 tariff. Both preserve the named return operation, analogous to the fixed descent chart above.

Open LRC, Chan–Pak, Collatz and absolute-shtuka goals are not solved by these representation and obstruction theorems.

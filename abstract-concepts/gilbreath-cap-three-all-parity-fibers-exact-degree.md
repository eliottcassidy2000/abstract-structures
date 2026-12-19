# Cap-three Gilbreath: all parity fibers and the exact carry degree

This proves and sharpens the general-word observation in [the one-odd-endpoint carry card](https://github.com/eliottcassidy2000/abstract-structures/blob/4a276e8d1034a1201aaecac3a801d6d2d35d12fd/abstract-concepts/gilbreath-cap-three-terminal-carry-maximal-degree.md). It is a local integer-tape theorem. No independent high-bit model for actual prime gaps is assumed.

## The extremal-height rigidity

Let D take successive adjacent absolute differences, and let every entry of an n-site input be in the real interval [0,H], H>0. The apex at depth n−1 is H **if and only if** the entire input is binary in {0,H} and the corresponding Boolean Pascal apex is 1.

Proof by induction. Differences of numbers in [0,H] remain there. If the apex is H, the induction hypothesis on the first difference row makes every entry of that row 0 or H, and at least one is H. A difference H forces its original endpoints to be {0,H}. Across every adjacent edge a difference 0 copies the known endpoint and a difference H swaps it; by connectedness the entire original row is binary. The converse is exact XOR evolution. The one-site case is immediate.

Fix a cap-three parity word b and write the free input as b_i+2x_i. If the Pascal apex is odd, the integer apex is 3 at **exactly one** assignment, x=b, and 1 at every other assignment. The carry is the Boolean minterm product_i(1+x_i+b_i), of full degree n. Under independent fair high bits the chance of 3 is 2^(-n), but prime-gap high bits are not supplied by that law.

## The even-apex degree

On a cell of low parity zero, its parents have equal low parity, and the new high bit is XOR of their high bits. On an odd cell, stop and substitute the exact minterm for that whole ancestor interval. Start with coefficient 1 at the apex, propagate coefficients through even cells downwards mod 2, cancel repeated arrivals, and stop on each odd cell or input singleton. The high-bit polynomial is precisely the XOR of those interval minterms and reached singleton high bits. Its degree is the longest surviving interval (zero if none). Indeed the leading terms for all longest intervals are distinct squarefree monomials. When the maximum length is one, reached input high bits also have distinct variables; one uses a singleton only once, regardless of its parity. Thus this also determines the carry at every even apex, not just its top coefficient.

A direct absolute-difference iteration and Möbius transform verified the extremal fiber, its unique assignment, and the predicted degree for every parity word of widths 1–9 (1,022 parity fibers). This verifies the formulas separately from the proof; it is not a claim about distribution of the primes.

## Three prior mechanisms

[Lonely Runner quartic correction](https://github.com/eliottcassidy2000/math/blob/9d1076b172a5293dd9f637d8d6d10856104e14be/05-knowledge/results/lrc_phi4_quartic_stabilizer_macmini_S67.out) isolates a binding row invisible to its quadratic observer. Here the first missing term can span the entire input interval. [The same-side tournament inverse](https://github.com/eliottcassidy2000/math/blob/8859ca635a240e1fc037a5a993903715f1bf4a32/05-knowledge/results/chanpak_lrc_two_edit_ports_20261123/ONE-APEX-INVERSE.md) retains the contact mark to get literal binary recovery; here only the extremal apex, not a generic apex, recovers the assignment. [The Collatz pairing ladder](https://github.com/eliottcassidy2000/math/blob/a754aac33ebcc827b6dc3907491aec5800a210fd/01-canon/theorems/THM-4470-collatz-pairing-ladder-am-fair-and-defect-blind.md) retains pair sums across changes that alter orbit behavior; the warning here is that low Pascal parity alone allows both 1 and 3 on an odd fiber. The open prime question is whether the actual consecutive-gap arithmetic excludes specific extremal assignments or supplies a global bound without a cap.

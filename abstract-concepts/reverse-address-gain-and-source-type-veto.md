# Reverse address gain and source-type veto

**Objects.** A marked forward itinerary, a prospective inverse itinerary using a different incoming edge, a shared seed address, and a source-type constraint. Reverse search has to preserve both the affine slope (height order) and affine intercept (exact congruences).

**Proof move.** Compare the union of reverse receipts in a single ternary address trie. Before comparing unions for a restricted source family, transport the dyadic residue of the *source* through each tape. Parity labels at the next k forward steps specify the landing mod 2^k; reversing an odd shortcut only divides by 3 and therefore preserves the ability to read that residue.

**Example and loss.** [Two Collatz loops and the 24-step threshold](https://github.com/eliottcassidy2000/math/blob/bf664f0f07e1f29142fd84227061c804255c01a6/research/ramanujan-collatz-rational-loop-beats-110-at-24.md) show a strict gain in unrestricted smaller fresh joins, but the entire added tape has source 127+512t, never a square. The mod-8 test equals the two projections at budgets 23–25; it does not prove an integer square exists in any surviving cylinder. Compare [first-hit inverses](fold-right-edge-preimages-and-addressed-bit-audits.md): later return, admissible residue, and actual first crossing are distinct observations. In Gilbreath the analogous extra source restriction is primality and the absence of intervening primes, not a second modular report.

**Next test.** Seek a useful reverse tape whose source keeps the correct class modulo 8 before paying for an exact square or Pell constraint.

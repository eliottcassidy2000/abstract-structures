# A genuinely mixed Gilbreath comparison ledger can conceal a prime-gap height violation

The [odd-smaller Rule 90 lift](./gilbreath-odd-smaller-rule90-forced-second-bit.md) makes a local integer comparison observable. Its synthetic height example had no active correction. The earlier [actual mod-8 deck witness](./gilbreath-actual-prime-width-five-full-mod8-alias.md) likewise had an all-even tape and therefore zero correction. Can the ambiguity persist on consecutive-prime data with a genuinely active ledger? Yes.

Two completely consecutive prime windows (verified by trial division on each closed interval):

    1611367 1611391 1611397 1611419 1611433 1611439
    1704727 1704751 1704757 1704763 1704793 1704799

Both windows start at 7 mod 16, span 72, have the same first and last half-gaps (12 and 3), and have identical **ordered** prime addresses modulo 16. The half-gap triangles are

    12 3 11 7 3          12 3 3 15 3
      9 8 4 4              9 0 12 12
        1 4 0                9 12 0
          3 4                  3 12
            1                    9

Each pair of named cells agrees modulo eight. Their full odd-smaller ledgers agree and have three nonzero marks: row-by-row 1000, 000, 10, 1. In particular even a mixed readout with the mod-8 integer diagram and the exact comparison correction at every gate does not distinguish a safe interior apex 1 from a late height 9. These are not leading prime-2 windows; the result establishes which data a leading-wall proof must augment, not a counterexample.

For a simpler mod-4 witness with the same features at precision 4 and ordered prime addresses mod 8, take

    41669 41681 41687 41719 41729 41737
    67061 67073 67079 67103 67121 67129

Their common span is 68, endpoint half-gaps 6 and 4, and ledgers 1110, 000, 00, 0. Their apices are 0 and 4. Neither new witness is claimed to preserve the full ordered bigram deck.

Replay: sieve consecutive prime windows of six primes. Key each by the first prime mod 2M, first and last half-gaps, common span, and concatenated named difference cells modulo M. Keep keys with at least one odd-smaller gate, then compare integer apex ≤1 versus ≥2 in any key collision. Equality of the complete mod-M traces when 4|M already forces equality of the odd-smaller ledger, via its defining mod-4 update. We used M=4 and M=8. Direct trial division independently verifies the displayed fixtures, without trusting the completeness of the scan.

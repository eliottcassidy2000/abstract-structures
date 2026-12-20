# Pollock exchange 73: the diagonal chart's cap is globally sharp

[Heraclitus's hexagonal construction](https://github.com/eliottcassidy2000/math/blob/059cc4e433bb33ccc8bbd6ca35d7f0b7e0b830ac/research/heraclitus-pollock-hexagonal-diagonal-shift-two-prime-branches.md) reaches the tetrahedral correction 73 at cap 231. No non-diagonal chart improves it. There is exactly one minimizing pair up to common reflection and exchange of the two tuples, with indices sorted within each tuple:

    (26,38,158,220), (1,99,111,231).

This is the common reflection i↦232−i of the original diagonal witness. Equal sums and equal square sums can be checked directly; the tetrahedral totals differ by 73, and the octahedral totals differ by 292. This result is about exchange, not target coverage.

## Exhaustive certificate

Apply [Weil's cap formula](https://github.com/eliottcassidy2000/math/blob/50917599c9ac7f0ae05f9749fb0de88893e32201/research/weil-pollock-odd-exchanges-exact-index-cap-table.md). An odd correction forces one tuple to be all even and the other all odd, so the three doubled Hadamard axes of each tuple are odd. Distinct indices force distinct absolute axes. A sorted absolute triple 0<a<b<c has single-tuple cap 1+b+c, so for a putative cap ≤231 it suffices to use b+c<231. For equal squared norms compare products P,Q. If product signs agree, require |P−Q|=146; if they disagree require P+Q=146. An axis triple paired with itself under opposite signs has odd correction equal to its product, never 73, since three distinct positive odd factors have the two larger factors >1. Up to simultaneously negating both triples and permuting the tuple slots, for each surviving product test use the doubled offsets
    (a+b+c,a−b−c,−a+b−c,−a−b+c)
and choose their overall signs accordingly. The minimum possible cap is 1 plus half the range of the union of both offset lists, obtained by translating the least index to 1.

The complete bank contains 61,712 triples and 510,029 unordered distinct equal-norm pair comparisons. Exactly one passes either product test, with triples (25,37,157) and (11,109,121), on the same-sign branch. Their union offset span is 460, proving both the lower bound and the uniqueness. A compact replay of the bank counts is:

    for c=5,7,...,229:
      for b=3,5,...,c-2 with b+c<231:
        for a=1,3,...,b-2:
          n=a²+b²+c²; p=abc
          for each earlier (v,q) in bank[n]:
            if abs(p−q)==146 or p+q==146: record ((a,b,c),v)
          append ((a,b,c),p) to bank[n]

This is a bounded exhaustive argument whose bound is complete for the minimum because a witness at 231 is known.

# Four pooled parities suffice at the actual five-hot Gilbreath seam

At the [1279-to-1301 seam](https://github.com/eliottcassidy2000/math/blob/f918fe14f5391f2cd0fa46562d47af10847d6937/research/ramanujan-gilbreath-five-hot-prime-seam-and-box-barrier.md), the observed carries are (3,4,2,4,2), and the five-step binary drive is 10001. Holding the first carry at 3, let the last four range independently over 0 through 8. [Hadamard's sharp named-bit result](https://github.com/eliottcassidy2000/math/blob/3c07a3eeb0430e9adeae6f783ab0ea9c81bf249c/research/gilbreath-five-hot-seam-sharp-initial-bit-budget.md) needs six initial coordinate bits to certify five-step cooling. Two of those reads can be saved by a marked linear observable:

- Exactly **four pooled XOR reads** are necessary and sufficient on clean data, even if the clean strategy can choose queries adaptively.
- Exactly **five fixed pooled reads** suffice and are necessary against one known erasure, and **seven** against one wrong probe answer. More generally the minimum fixed count with t wrong probe answers and e erasures is the shortest length of a binary linear dimension-four code of distance at least 2t+e+1. This is about probe noise, not errors in the five prescribed drive letters.

## Four combinations and four independent bad directions

Pack the four unknown initial heights into 16 bits in order from the least-significant nibble. The observed word is hexadecimal 2424 (read nibbles from right to left). The four parity masks, in hexadecimal, are
`0009, 4090, 0900, c000.`
Every observed parity is zero. Propagating all states that match those four bits leaves 256 possibilities and every one is binary after the fifth step.

For the sharp lower bound, XOR the observed word with any nonzero vector in the span of masks
`0001, 0054, 0300, 5430.`
All 15 resulting words are still in the cap box and fail to cool by step five. Thus to distinguish the true word from all of them a linear bank must be injective on this four-dimensional subspace. Even for adaptive clean queries, just take the probes performed on the true, clean transcript: with three probes some nonzero vector in the subspace is invisible on that entire path.

For fixed noisy queries, the restriction of the probe list to this subspace is a binary linear code of dimension four. If a nonzero codeword has weight at most 2t+e, the balls of possible reports for that bad state and for the actual word can overlap, allowing erasures on common differences. Conversely compose the four clean probes with any generator of a dimension-four code at the required distance. Each bad state now differs from the true report in at least that distance, since it differed in at least one of the four clean bits. The single-erasure optimum uses the ordinary one-bit parity extension; the one-error optimum uses the length-seven Hamming code. Six cannot suffice for one error, since 16 disjoint radius-one balls would need 16·7>64 reports.

## Literal certificate

    from itertools import product
    def word(v): return sum(a << (4*i) for i,a in enumerate(v))
    def cold(code):
        s=[3]+[(code>>(4*i))&15 for i in range(4)]
        for b in (1,0,0,0,1):
            for j in range(5):
                b=s[j]=abs(s[j]-b)
        return max(s)<=1
    ref=0x2424
    masks=(0x0009,0x4090,0x0900,0xc000)
    def probe(x): return tuple((m&x).bit_count()%2 for m in masks)
    kept=[word(v) for v in product(range(9),repeat=4) if probe(word(v))==probe(ref)]
    assert len(kept)==256 and all(map(cold,kept))
    U=[0]
    for v in (0x0001,0x0054,0x0300,0x5430):
        U += [x^v for x in U]
    assert len(set(U))==16
    for x in U[1:]:
        y=x^ref
        assert all((y>>(4*i)&15)<=8 for i in range(4)) and not cold(y)

The initial state and drive come from consecutive primes, but the certificate still begins after the binary seam is known. It does not guarantee the next suitable seam or a forward bound on prime gaps.

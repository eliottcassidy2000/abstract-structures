# Balanced coarse Gilbreath endpoints: exact support and integer heat

This combines the [coarse endpoint atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/9f0a109a37c611d8771e8553eea1a82018c51d68/concepts/exact-vs-noisy-traces/gilbreath-prime-coarse-endpoint-pair-query-budget.md) with [balanced noisy-lane work](https://github.com/eliottcassidy2000/math/blob/db1659eada2a125e613011124f244906c76f5f58/research/erdos-gilbreath-balanced-even-lane-noisy-reread-formula.md). The integer test complements [the near-Euler integer heat census](https://github.com/eliottcassidy2000/math/blob/e78d30a0a427825df9064d0491911a2173f0044c/research/littlewood-gilbreath-near-euler-actual-integer-heat.md), but does not impose an Euler tour.

Odd-prime index starts at 0 for 3. Take the first and last eight entries of a block of forty consecutive primes and read the bit (p>>1)&1 at each entry. Let A and B be those eight-bit words, least significant bit first. Require both to have weight four and the same coarse label. Equivalently, their respective opposite-pair XOR vectors q coincide. Then A XOR B=(z,z). Write H for the coordinates where q is zero.

**Exact support.** z has even weight on H and no constraint off H. Each mixed pair is unaffected in weight; the homogeneous pairs split equally into 00 and 11, and flipping a selected group preserves weight iff it contains equal numbers of each. Conversely, any even-sized selected subset of H can be assigned half 00 and half 11, and the complement can be balanced independently. The sieve attains every allowed z in each of eight rank phases and every possible q: 576 cells, completed at terminal prime 4,459,739. Thus three distinct noiseless pair-coordinate reads are necessary and sufficient when H is nonempty, four otherwise. Every mixed coordinate has a singleton rival to zero; on H every two-element support occurs, so at most one may be left unread. The all-zero branch proves the same lower bound for feedback.

**Integer obstruction with the entire endpoint marks fixed.** At rank phase 5 and A=B=150 (binary written most significant first: 10010110), the actual prime block 975581–976127 finishes its integer half-gap difference triangle at 2, while 1121509–1122139 finishes at 0. The final rows of the first are [0,0,0,2], [0,0,2], [0,2], [2]; the second has all zeroes there. Each row is the absolute adjacent difference of the previous row. An all-binary row stays binary, so the first block never cooled. These agree even on the full two endpoint words, not just the counts or the coarse label. Across the scan through 12 million there are 72 hot blocks among 1287 with balanced identical endpoint words, spread over 39 of the 64 (phase,q) fibers. These are interior blocks, not tests of the prime-2 wall. The remaining proof question is which constraint on actual prime adjacency or signed/magnitude data can control that wall.

```python
from math import isqrt
N = 12_000_000
c = bytearray(N+1)
for p in range(3,isqrt(N)+1,2):
    if not c[p]:
        c[p*p:N+1:2*p] = b'\1'*((N-p*p)//(2*p)+1)
P = [p for p in range(3,N+1,2) if not c[p]]
x = [(p>>1)&1 for p in P]
W = [sum(x[i+b]<<b for b in range(8)) for i in range(len(x)-7)]
first, heat, split = {}, {}, {}
for i in range(len(P)-39):
    a,b = W[i],W[i+32]
    if a.bit_count()!=4 or b.bit_count()!=4:
        continue
    t=a^b
    z=t&15
    if t>>4!=z:
        continue
    q=(a>>4)^(a&15)
    assert (z&(15^q)).bit_count()%2==0
    first.setdefault((i%8,q,z),P[i+39])
    if z==0:
        R=[(P[j+1]-P[j])//2 for j in range(i,i+39)]
        while len(R)>1:
            R=[abs(y-x) for x,y in zip(R,R[1:])]
        heat[R[0]]=heat.get(R[0],0)+1
        if R[0]>1:
            split.setdefault((i%8,q),P[i])
        if P[i] in (975581,1121509):
            print(i%8,a,b,P[i],P[i+39],R[0])
expected={(p,q,z) for p in range(8) for q in range(16)
          if q.bit_count()%2==0 for z in range(16)
          if (z&(15^q)).bit_count()%2==0}
assert set(first)==expected and len(first)==576 and max(first.values())==4459739
assert sum(heat.values())==1287 and heat[0]==1215 and len(split)==39
```

## Three archive transfers worth testing

- [Golden alternation transport](https://github.com/eliottcassidy2000/math/blob/f7324d6115ff93576330394105229b414b11549d/05-knowledge/results/amm12592-golden-transient-bound-boxeph.md): its difference-conjugation demonstrates why an alternating sign pattern and a magnitude envelope are separate inputs. Test signed interior envelopes on the matched cold/hot windows rather than adding more endpoint parities.
- [Diagonal three-phase colouring](https://github.com/eliottcassidy2000/math/blob/9d307725976ad202315180c2f54a780a2964f253/05-knowledge/results/diagonal_palette_holonomy_20261011g.md): opposite palette advances commute with reflection yet leave no fixed colour for the diagonal. Treat q agreement as a bulk relation and demand an independent invariant on the prime-2 seam.
- [Lonely Runner arc-width lemma](https://github.com/eliottcassidy2000/math/blob/ff4d8152bb92a45bd367b6bac6110dcd70803152/01-canon/theorems/THM-526-lrc-arc-width-lemma-large-stranger-discharge.md): its largest connected safe component can avoid a narrow danger tooth even when aggregate measure does not choose a witness. Test contiguous cooling chambers, not merely the count of cooling rows. The transfer is a design suggestion only.

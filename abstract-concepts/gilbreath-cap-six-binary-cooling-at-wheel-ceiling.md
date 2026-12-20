# Cap-six binary cooling at the top three admissible lengths

For odd primes above 61 with gaps at most 12, there are at most **165 consecutive prime sites** in a block. For blocks with 163, 164 or 165 sites, the half-gap apex is already binary (0 or 1). Thus in such capped blocks every existing half-gap cell at depth **161 or later** is binary. This is a nonvacuous statement in the admissible-template model: all three sizes have admissible templates, and the length-165 ceiling is attained in that relaxation. It does not imply binary cooling at useful depths for shorter blocks.

## Combining the length wheel with a Rule 90 obstruction

In half-gap coordinates, admissibility modulo an odd prime means avoiding one residue class. By the Chinese remainder theorem all these choices are a common translation of the reduced residues in the odd wheel. Split the cyclic list at consecutive distances greater than 6. Any admissible template with gaps at most 6 is a subsequence of one component. The wheel through 61 has largest component length 165. At that length the 32 distinct oriented gap words all pass the remaining prime checks through 163 (larger primes cannot be covered), and the final apex histogram is 28 zero and 4 one.

[Cauchy's ternary cooling](https://github.com/eliottcassidy2000/math/blob/c4e795bf043a6b6b3028dd1444fb3fdc013219fc/research/cauchy-gilbreath-cap-six-ternary-cooling.md) bounds row 64 by 2. [Hadamard's finite-cone criterion](https://github.com/eliottcassidy2000/math/blob/e98b4d84a9154fb7a759a0abb72460ab39d40175/research/hadamard-gilbreath-ternary-cone-parity-first-witness.md) then forces all of the depth-64 input row to a height-two apex to be even. By the power-of-two Pascal identity, its original half-gap word must be 64-periodic mod 2. Enumerating even *interior deletions* from the wheel components, not just windows of full components, leaves these exact counts:
```
prime sites     163     164   165
gap words    107168    2646    32
64-periodic       0       0     0
```
Completeness of the deletion rule: to get a cap-six subsequence, delete its omitted endpoints and interior points in any order. Adding more intermediate points can only reduce any gap between the target's endpoints. Hence a deletion inside a current component is allowed whenever it replaces its two gaps by their sum, provided the sum is at most 6.

## Reproducible integer certificate without the full product wheel

Begin with the wheel through 19. When adjoining a prime p, take every old component and delete the points in each possible single residue class mod p, separately. All p choices occur by translating by multiples of the old wheel modulus, which is invertible mod p. Split again at each distance above 6. A component can split but cannot merge with another, so discard anything shorter than 163 at each step. Keeping only normalized oriented gap words is exact.

```python
from itertools import accumulate
from math import prod

def add(xs, bank):
    if len(xs) >= 163:
        bank.add(''.join(str(y-x) for x,y in zip(xs,xs[1:])))

P = (3,5,7,11,13,17,19)
M = prod(P)
bad = bytearray(M)
for p in P:
    bad[::p] = bytes([1])*(M//p)
last = 1
for x in range(2,M):
    if not bad[x]:
        if x-last > 6:
            cut = x
            break
        last = x

bank, part = set(), []
for x in range(cut,cut+M):
    if not bad[x%M]:
        if part and x-part[-1] > 6:
            add(part,bank)
            part = []
        part.append(x)
add(part,bank)
sizes = [len(bank)]
for p in (23,29,31,37,41,43,47,53,59,61):
    nxt = set()
    for w in bank:
        xs = (0,*accumulate(map(int,w)))
        for r in range(p):
            part = []
            for x in xs:
                if x%p != r:
                    if part and x-part[-1] > 6:
                        add(part,nxt)
                        part = []
                    part.append(x)
            add(part,nxt)
    bank = nxt
    sizes.append(len(bank))
assert sizes == [18,16,10,4,4,12,18,44,110,346,1040]
assert max(map(len,bank)) == 164

counts = []
for n in (165,164,163):
    level = [w for w in bank if len(w)==n-1]
    counts.append(len(level))
    for w in level:
        assert any((int(a)-int(b))%2 for a,b in zip(w,w[64:]))
        if n > 163:
            bank.update((w[1:],w[:-1]))
            for i in range(len(w)-1):
                g = int(w[i])+int(w[i+1])
                if g <= 6:
                    bank.add(w[:i]+str(g)+w[i+2:])
assert counts == [32,2646,107168]
```

This is an endpoint result for cap-six blocks, not a uniform height bound at lower depths or a proof of the familiar wall from prime 2.
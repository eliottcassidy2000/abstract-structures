# Gilbreath depth three: a 28-cell cap-nine ceiling

Consider consecutive primes greater than 11, with half-gaps in [1,9]. Put
D(a,b,c)=||a-b|-|b-c||. A run of positive multiples of three in the third
difference row has one fixed residue R modulo three in the second row,
and successive exact second-row magnitudes must differ. The maximum number
of cells for R=0,1,2 is bounded by **28,9,6**, respectively. These bounds
are sharp for the all-prime admissibility model, and conditionally sharp
for consecutive primes under Dickson's prime-tuples conjecture. They do
not bound the unrestricted left wall.

## Finite proof and independent check

Use W=1155=3*5*7*11 and coordinates p/2 modulo W. A state (u,a,b,c) retains
the last three gaps and their terminal residue. Keep it only if its four
sites are units and D(a,b,c) has residue R. An arc appends d if u+d is a
unit, D(b,c,d) has residue R, and D(b,c,d) differs from D(a,b,c).
Starting with all states, take successors until extinction. Independently,
depth-first computing longest outgoing walks with a recursion-stack cycle
check gives 28,9,6. For W=105 a closed walk exists: take current state
(34,3,9,3), append
`3,6,9,9,3,9,6,9,9,9,3,9,6,3,9,3`.
It advances the residue by exactly 105; after 11 translations some lifted
site is zero modulo 11, regardless of the starting lift. The graph check
accounts for alternate walks as well.

```python
from math import gcd
from itertools import product

def D(a,b,c):
    return abs(abs(a-b)-abs(b-c))

def ceiling(W,R):
    unit = lambda u: gcd(u % W,W)==1
    G = {(u,a,b,c) for u in range(W) if unit(u)
         for a,b,c in product(range(1,10),repeat=3)
         if unit(u-c) and unit(u-c-b) and unit(u-c-b-a)
         and D(a,b,c)%3==R}
    k=0
    while G:
        J={( (u+d)%W,b,c,d) for u,a,b,c in G for d in range(1,10)
           if unit(u+d) and D(b,c,d)%3==R and D(b,c,d)!=D(a,b,c)}
        if not J:
            return k
        G=J
        k+=1
        assert k<40
assert [ceiling(1155,r) for r in range(3)] == [28,9,6]
```

## Sharpness in the admissible model and actual examples

Each list below gives selected prime offsets in the original (unhalved)
coordinate, for R=0,1,2 respectively:
```
0,18,34,42,58,72,88,90,100,102,118,120,130,132,148,162,174,178,190,204,220,228,244,258,274,282,298,300,304,310,324,330
0,4,22,28,30,34,48,54,60,64,78,84,90
0,2,18,24,30,32,48,54,60,62
```
They omit a residue at every prime up through their number of selected
sites (direct modular check), hence at every prime. In each list choose a
different prime exceeding the span for every skipped even offset and
force that offset to be composite by CRT. A blocker then does not divide
any selected form, and at all other odd primes the CRT progression is
surjective, preserving admissibility. Choose odd starts. Dickson on the
selected affine forms now gives the conditional adjacency claim.

A sieve through 50,000,000 found observed maxima 7,5,5. Independent trial
division confirms the consecutive windows 4046423–4046507,
30626831–30626887, and 19334059–19334143 attaining them (each third row
is entirely 3). These are observations, not a global bound stronger than
the wheel. The depth-two comparison is [the 16-cell cap-nine card](https://github.com/eliottcassidy2000/abstract-structures/blob/2619510b500b62e7ba27eac1cf266711d4d160e2/abstract-concepts/gilbreath-positive-depth-two-cap-nine-sharp-wheel.md).

## Adjacent archive mechanisms

* [Antipodal torus index](https://github.com/eliottcassidy2000/math/blob/7d4a8cea3c7cfc17553cd1219989219c8653fccd/04-computation/z2_index_lrc_opus_S402.py): a free action does not force a high obstruction; likewise an infinite projected walk survives a coarse test until the finer test is specified.
* [Tribonacci boundary-conditioned gluing](https://github.com/eliottcassidy2000/math/blob/7d4a8cea3c7cfc17553cd1219989219c8653fccd/03-artifacts/drafts/tribonacci-web-research.md): preserve extension states at the seam; a scalar count or residue class does not enforce inequality of the two exact magnitudes.
* [Marked Collatz monodromy](https://github.com/eliottcassidy2000/math/blob/7d4a8cea3c7cfc17553cd1219989219c8653fccd/04-computation/experiments/collatz_bott_marked_periodicity_20261007d.py): the closed walk has a nonzero lifted displacement, just as a return must be checked on the marked coordinate. The displacement is 105 here and gives a concrete test at the next prime.

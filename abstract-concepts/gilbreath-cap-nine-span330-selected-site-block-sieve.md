# No cap-nine 28-cell run with starting prime at most 10^18

For primes starting above 17, a 28-cell run of positive multiples of three
in the third half-gap row with all half-gaps at most 9 must be the
[unique span-330 word or its reversal](https://github.com/eliottcassidy2000/abstract-structures/blob/0cf23487771950d9409a9980d8b394eee790dad6/abstract-concepts/gilbreath-cap-nine-depth-three-extremal-recurrent-component-switch.md),
in one of the [two forced phases](https://github.com/eliottcassidy2000/math/blob/9ede0209c24cf465d2ea4c61cdd34836ee3e6564/research/gauss-gilbreath-cap-nine-extremal-shape-and-crt-rigidity.md).
Extending the [10^15 exact bound](https://github.com/eliottcassidy2000/math/blob/d948c9d098a0db885ca3026a3c9140605bbc2ce4/research/gauss-gilbreath-cap-nine-span330-no-start-through-quadrillion.md)
and the [10^16 check](https://github.com/eliottcassidy2000/math/blob/268552fed3d7c8eb009198bd0bb7ed81a8f63fad/research/euler-gilbreath-span330-no-start-through-ten-quadrillion.md),
both orientations are excluded through 10^18 by selected-site divisibility alone.

    orientation       through 41      through 97      through 293      through 313      through 1471
    forward          819983278          784669          447          302          0
    reverse          819983580          783620          478          350          0

The largest first blocking primes were 1471 in the forward orientation and 1373 in the reverse, so 1471 is the sharp selected-site sieve cutoff for this range. The two rows are counts of candidate start integers, not prime counts.
The imposed classes have least representatives greater than 1471, so
a selected site divisible by a tested prime genuinely fails. The
31 unresolved holes never need to be tested for compositeness. Thus the
actual depth-three ceiling in this search range is at most 27, not known
to be attained. For starts at odd primes <=17, the first depth-three
cell already fails the positive mod-3 test by direct evaluation.

## Block sieve and replay

Only test admissible starts modulo all primes through 41 and parity.
In each remaining arithmetic progression a+St, for each new sieve prime
q compile a periodic Boolean mask of positions t for which all selected
sites are nonzero mod q. Use exact integer division for the last block.
Two separate implementations (32-bit block intersections and full
progression masks) agree on the counts. A compact full-mask replay:

```python
from math import isqrt
from itertools import accumulate
D=[0]+list(accumulate(2*int(d) for d in "3732184878487626781518151878489"))
X=10**18
def count(r,D):
    def good(p):
        row=[1]*p
        for d in D: row[-d%p]=0
        return row
    M,L=255255,[r]
    for q in (19,23,29,31,37,41):
        g=good(q)
        L=[a+t*M for a in L for t in range(q) if g[(a+t*M)%q]]
        M*=q
    assert len(L)==249480
    S=2*M
    N,R=divmod(X,S)
    Q=[q for q in range(43,1472)
       if all(q%d for d in range(2,isqrt(q)+1))]
    masks=[(q,[int((''.join(str(g[(r+j*S)%q]) for j in range(q-1,-1,-1))
                     * ((N+q)//q)),2) for r in range(q)])
           for q in Q if q<=97 for g in [good(q)]]
    late=[(q,good(q),S%q) for q in Q if q>97]
    C=[0]*5
    for a in L:
        if a%2==0: a+=M
        L0=N+(a<=R)
        C[0]+=L0
        mask=(1<<L0)-1
        for q,g in masks: mask &= g[a%q]
        while mask:
            lo=mask&-mask
            t=lo.bit_length()-1
            mask^=lo
            C[1]+=1
            stop=next((q for q,g,s in late if not g[(a%q+t*s)%q]),1472)
            for i,B in enumerate((293,313,1471),2): C[i]+=stop>B
    return C
assert count(72461,D)==[819983278,784669,447,302,0]
assert count(182464,[330-d for d in D[::-1]])==[819983580,783620,478,350,0]
```

## Archive parallels

* [Lonely Runner obligation hypergraph](https://github.com/eliottcassidy2000/math/blob/64058dc9f1cb0b559dc8b27b6e99235bbea8e8b9/04-computation/lrc_obligation_hypergraph_s574.py): here the proof obligation is to veto every start; a single marked composite is a certificate, just as one missed clock obligation vetoes a candidate runner configuration.
* [Conic boundary support](https://github.com/eliottcassidy2000/math/blob/64058dc9f1cb0b559dc8b27b6e99235bbea8e8b9/05-knowledge/results/conic_boundary_support_20261020j/check.py): the exact rational checks refuse to promote a finite necessary-condition audit to a HN theorem, just as this sieve does not promote absence below a cutoff to a global prime statement.
* [Shared geometric phases](https://github.com/eliottcassidy2000/math/blob/64058dc9f1cb0b559dc8b27b6e99235bbea8e8b9/05-knowledge/results/shared_phase_geometry_20261018b.md): intersect exact constraints in the phase register before expanding the construction. Here each selected offset supplies a forbidden phase, and the same start must avoid all of them.

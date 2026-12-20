# Cap-six half-gap height three disappears at depth 51

Every consecutive-prime block above 47 with gaps at most 12 has **half-gap heights at most two at depths 51 and later**. This improves the [depth-28 height-three bound](https://github.com/eliottcassidy2000/abstract-structures/blob/6c09350f72b71a6be2d4cb2664286290646bcfd9/abstract-concepts/gilbreath-cap-six-all-cones-height-four-cutoff.md). The proof is a finite exact wheel certificate on the full alphabet 1–6; it uses no Euler condition. A 51-gap template reaches height three and passes *every* prime-tuple admissibility test, so the cutoff is exact for that relaxation, not claimed sharp for actual primes.

Every cell ≥3 has at least one parent ≥3, because |a−b|≤max(a,b). Keep both possible extension directions; before depth 28 do not assume uniqueness. At depth 28 and later all cells belong to [0,3], so a surviving 3 has exactly one high parent, and the other is 0. The first finite step in this regime can be represented by the two edge diagonals of a word. On appending x, read the right edge from depth zero upwards and replace x by |x−e| at each read. The visited x values form the new right edge. The old left edge is unchanged except for appending the new apex at its end. Prepending uses the reflected rule. The wheel mask translates on prepending, and just picks up one residue on appending. This avoids recomputing triangles or rescanning prime offsets for each extension.

Counts at lengths 2,…,52:
```
8,24,50,106,182,350,616,964,1196,1700,2184,2970,3576,4592,5434,6176,5942,6610,7094,8884,7912,9188,8236,9504,6856,6778,5754,6338,5416,6696,5232,5016,4328,3694,2518,2312,1966,1908,1576,674,512,390,454,230,216,142,132,4,2,2,0
```
The last two templates at length 51 are reversals. One is `323454561545634566361636332345456154323616212361215`. It has apex 3, raw span 382, and is admissible at every prime: the replay checks through 47, and there are only 52 points, all of the same parity. On this orientation the only extensions preserving height three are prepending 1, 3, or 5 (rejected respectively by 5, 13, 3), and appending 2, 4, or 6 (rejected respectively by 3, 7, 17). All other extensions are already cold.

Exact Python replay (any larger wheel primes than 47 cannot affect these lengths):
```python
P = (3,5,7,11,13,17,19,23,29,31,37,41,43,47)
full = tuple((1<<p)-1 for p in P)
S = {str(g): ((g,),(g,),g,tuple(1|(1<<(g%p)) for p in P))
     for g in (3,4,5,6)}
counts = []
for n in range(2,53):
    N = {}
    for word,(left,right,span,masks) in S.items():
        for g in range(1,7):
            for prepend in (False,True):
                w = str(g)+word if prepend else word+str(g)
                if w in N:
                    continue
                d = [g]
                for e in (left if prepend else right):
                    d.append(abs(d[-1]-e))
                y = d[-1]
                if y < 3:
                    continue
                new = []
                for p, mask, allbits in zip(P,masks,full):
                    if prepend:
                        s = g%p
                        nxt = (((mask<<s)|(mask>>(p-s)))&allbits)|1
                    else:
                        nxt = mask|(1<<((span+g)%p))
                    if nxt == allbits:
                        break
                    new.append(nxt)
                if len(new) == len(P):
                    edges = (tuple(d),right+(y,)) if prepend else (left+(y,),tuple(d))
                    N[w] = (*edges, span+g, tuple(new))
    S = N
    counts.append(len(S))
    if n == 51:
        witness = "323454561545634566361636332345456154323616212361215"
        assert set(S) == {witness,witness[::-1]}
assert counts == [8,24,50,106,182,350,616,964,1196,1700,2184,2970,3576,4592,5434,6176,5942,6610,7094,8884,7912,9188,8236,9504,6856,6778,5754,6338,5416,6696,5232,5016,4328,3694,2518,2312,1966,1908,1576,674,512,390,454,230,216,142,132,4,2,2,0]
```
Induction proves completeness: a hot child has a hot parent, and wheel admissibility of the child implies wheel admissibility of each parent. Height at most two persists under the update. No binary cooling or leading-one proof follows.
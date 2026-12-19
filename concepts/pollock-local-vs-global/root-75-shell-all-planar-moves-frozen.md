# Six isolated planar types on the root-75 Pollock shell

This extends the [full ternary closure of the 3–4–5 generators](https://github.com/eliottcassidy2000/math/blob/40f75534f10f2811a381c25fc9a73590f74554db/research/riemann-pollock-345-rotations-full-ternary-closure.md) and the [exact integral rotation-chain test](https://github.com/eliottcassidy2000/math/blob/fd2b47ddee6f1af9bbf2cfe83c833a2d864079ad/research/littlewood-pollock-two-rotations-beat-prime-height-fence.md). It changes the actual moves, not the set of Pollock targets.

## All planar moves fail on the seed shell, even ignoring the entry denominator

The [root-75 Pell seed](https://github.com/eliottcassidy2000/math/blob/7ce381bf4831b4dda40b1eade1950582823004b4/research/hadamard-pollock-nonpaired-pell-fcc-outside-affine-atlas.md) has FCC vector (29,16,25) and squared norm 1722. The complete sorted absolute-value list on this integer sphere is

    A=(1,11,40) B=(4,5,41) C=(8,17,37)
    D=(13,23,32) E=(16,25,29) F=(19,20,31).

Every one has one even coordinate and three units mod 3. After aligning the even coordinates, the [joint dyadic and ternary closure](https://github.com/eliottcassidy2000/math/blob/0983ce11061a912c52434ab219d0b597ae973a57/research/riemann-pollock-axial-rotation-dyadic-and-ternary-closure.md) therefore does not distinguish them. But 18 distinct absolute coordinate values occur in the list. Any coordinate-plane rotation leaves one coordinate intact. Thus **every planar move remains in its own type**, even with arbitrary rational denominators, arbitrary chain length, and no height restriction. This is stronger here than the [denominator-prime lock](https://github.com/eliottcassidy2000/math/blob/b1927626fe8ab2f1ea33ab0f16674fa0aafce35e/research/shannon-pollock-finite-pythagorean-bank-prime-lock.md). That lock at 5 does apply to the whole root-75 Pell branch: k and L stay 0 mod 5, and (L²+13²)/2+k² is 2 mod 5.

## Three-axis rational rotations reconnect the shell

Allow proper rational rotations in three dimensions with integral endpoints. Quotient by absolute-value type: a signed permutation can change the labels at which a move is witnessed, and conjugation even by a determinant −1 signed permutation preserves proper rotations and denominator. For each pair of types the table gives the least single-step common denominator, reduced over the matrix entries.

| | A | B | C | D | E | F |
|---|---:|---:|---:|---:|---:|---:|
| A | — | 23 | 7 | 11 | 21 | 3 |
| B | 23 | — | 11 | 3 | 23 | 11 |
| C | 7 | 11 | — | 23 | 3 | 21 |
| D | 11 | 3 | 23 | — | 11 | 23 |
| E | 21 | 23 | 3 | 11 | — | 7 |
| F | 3 | 11 | 21 | 23 | 7 | — |

With denominators at most 3 there are three two-type components. At 7 they coarsen to sizes 4 and 2, and at **11** the graph first connects all six. Even requiring denominators prime to 3 the chain threshold is 11: at 7 use A–C and E–F, and at 11 add A–D, B–C, B–F and D–E. The minimum single-step escape from the seed E is 3; its first escape prime to 3 is 7, to F. For example the proper rotation with rows (-2,-2,-1),(-2,1,2),(-1,2,-2) divided by 3 sends E to (-37,17,-8). A matrix numerator with denominator 1 or 2 has only axis rows, so no simpler rational escape is possible.

All shell points keep the four shifted indices centered at 75 positive, since the sum of the absolute coordinates is at most sqrt(3·1722)<72. However the signed product varies. Only the magnitude type E has product magnitude 11600 required for the actual pinned cube. This is a graph of positive packets (possibly with changed target), not a process connecting distinct witnesses of 75³.

Exact replay (Python 3):

```python
from math import isqrt
from itertools import product
def typ(v): return tuple(sorted(map(abs,v)))
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def cross(a,b):
    return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def sphere(n):
    h=isqrt(n)
    for x,y in product(range(-h,h+1),repeat=2):
        z2=n-x*x-y*y
        if z2<0: continue
        z=isqrt(z2)
        if z*z==z2:
            yield (x,y,z)
            if z: yield (x,y,-z)
S=sorted(set(map(typ,sphere(1722))))
assert len(S)==6 and len({a for t in S for a in t})==18
best={}
for d in range(1,24):
    V=list(sphere(d*d))
    for a,b in product(V,repeat=2):
        if dot(a,b): continue
        C=cross(a,b)
        if any(x%d for x in C): continue
        c=tuple(x//d for x in C)
        for i,x in enumerate(S):
            y=[dot(r,x) for r in (a,b,c)]
            if any(z%d for z in y): continue
            j=S.index(typ(z//d for z in y))
            if i!=j: best.setdefault((i,j),d)
assert len(best)==30
print([[best.get((i,j)) for j in range(6)] for i in range(6)])
```

## Three older checks used as design constraints

- [Transitive tournament faces and their links](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md): a legal local face comes with its incidence test, not merely a vertex signature. Here sharing a fixed coordinate is the exact incidence test lost by the norm projection.
- [Moment-nullcone finite readout](https://github.com/eliottcassidy2000/math/blob/8e4e24ec1bb72ae49787615328a38d773a6c353a/01-canon/theorems/THM-1750-the-moment-nullcone-template.md): a complete finite observable can settle its own question without settling a finer one. A complete ternary orbit record cannot certify integer-shell edges.
- [Triangle-module interface budget](https://github.com/eliottcassidy2000/math/blob/ba54e5694afa3df83a5b0e972999f763bd8a7128/05-knowledge/results/session193_triangulated_proof_20261105/triangle_rearming/PROOF.md): moving more labels is not itself a repair; count actual cross-interface edges. On the six types this means a rational numerator audit, not assuming all allowed denominators have equal connectivity.

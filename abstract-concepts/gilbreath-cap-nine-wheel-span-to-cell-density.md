# The large-prime seam span converts to cells at rate 6/35

[Fermat's mandatory-seam law](https://github.com/eliottcassidy2000/math/blob/20aac2eec175238bce6e6436e6785f8311d3b676/research/fermat-gilbreath-wheel-mandatory-seams-sharp-large-prime-span.md) determines the maximal half-gap displacement in each recurrent component C of the cap-nine positive depth-three 105-wheel with one extra sieve prime p. Let g_p(C) be its seam-gap constant. The maximum number N_p(C) of depth-three cells in a walk **confined to C** satisfies
```
N_p(C) = (6/35) p g_p(C) + O(1).
```
The error is uniform over the four components and all primes coprime to 105. In particular it is the same leading conversion rate for each component, even though their seam-gap constants differ. This is not a bound for switching between components, nor a claim about actual primes.

## Why the densest clock is the correct one

Each arc appends one cell, and its positive displacement is the appended half-gap. Write a simple circuit as (displacement : appended cells). The two 61-state components each have the following census:
```
105:14 x4, 105:15 x2, 105:16 x4, 105:17 x2, 105:18 x1
210:31 x8, 210:32 x4
```
Each 29-state component has just two circuits, both 105:18. Thus the best cycle density is 18/105=6/35 in all four, and it is attained by a one-lap circuit.

For the upper bound, erase cycles from the projected path until a simple path remains. The cycle arcs add at most (6/35) times their total displacement; the remaining path costs at most |C|−1 cells. The seam bound then gives the asserted upper bound.

For the lower bound take the largest interval between forced stops. At each interior forbidden multiple choose an internal edge that strictly crosses it. Between two crossings route through a fixed vertex of a densest one-lap circuit, just as in the displacement construction. Short simple routes to and from the anchor cost bounded displacement. The remaining prescribed displacement is a multiple of 105 and is filled with densest laps. Thus all but bounded displacement is covered by arcs of exactly average density 6/35. Indeed there are at most 104 interior crossing sites regardless of p; the short routes, the end corrections, and the crossing edges have uniformly bounded total displacement. For p≥1400 there is room for the routes. The finitely many smaller p can be absorbed by enlarging the absolute error.

## Small replay

This uses the four projected SCCs of the [mod-11 mask card](https://github.com/eliottcassidy2000/abstract-structures/blob/403f41cead226956705e19b9518fe850bb37c2b3/abstract-concepts/gilbreath-depth-three-cap-nine-mod11-recurrent-masks.md); copy its G and recurrent definitions. A least-vertex restriction counts each directed simple circuit once.

```python
from collections import Counter
g=G(0)
def census(C):
    A=Counter()
    for s in C:
        def dfs(u,n,d,used):
            for v,w in g[u]:
                if v==s: A[d+w,n+1]+=1
                elif v in C and v>s and v not in used:
                    dfs(v,n+1,d+w,used|{v})
        dfs(s,0,0,{s})
    return dict(A)
small={(105,18):2}
large={(105,14):4,(105,15):2,(105,16):4,(105,17):2,(105,18):1,
       (210,31):8,(210,32):4}
for C in recurrent(g):
    assert census(C)==({29:small,61:large}[len(C)])
```

The reuse principle is to optimize a marked return by both its displacement and its count, as in the marked cyclic-return archive (linked in the mod-11 card). The only inter-component reach in the projected graph is between the two 29-state components in one direction. A global extension has to check whether a transition can jump across a forbidden site which is mandatory in *both* components; simply adding their largest intervals is not justified.

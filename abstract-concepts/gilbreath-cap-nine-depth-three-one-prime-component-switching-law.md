# The exact switching coefficient of the cap-nine depth-three wheel

Use the 105-wheel for depth-three runs of positive multiples of three with
half-gaps at most nine. Adjoin one sieve prime p, coprime to 105. The
maximum half-gap displacement over all three second-row residue classes
is p G(p mod 105)+O(1), and the maximum cell count is (6/35)p G(p mod
105)+O(1). The new coefficient ranges from 15 to 62. Switching strictly
improves the best confined coefficient in 24 of 48 residue classes. For
p=22 mod 105 the maximum grows from 47 (confined) to 62 (switching).
These are wheel statements, not assertions about consecutive-prime attainment.

## The bridge and its obstruction

The [confined-component theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/7602c427c56f4afe96ebf058cbfef4ea6c4eda3c/abstract-concepts/gilbreath-cap-nine-wheel-span-to-cell-density.md)
establishes both the mandatory-seam interpretation and the 6/35 cycle
density. Use that graph's state convention (terminal residue, last three
gaps), and coarsen it into strongly connected components. Except for
one direction between the two 29-state components, no cyclic component
can reach another. To replay, from each vertex of a cyclic component
take each exiting arc and then search through singleton components
until reaching a cyclic component (stop at first hit). The three
successful routes have residues

    46 → 47 → 52
    67 → 68 → 73
    53 → 61 → 68.

Source A and destination B have these seam residues, and the two other
cyclic components have seam sets L and R:

```
A 4 8 16 23 31 37 53 59 67 74 82 86 94 101
B 4 11 19 23 31 38 46 52 68 74 82 89 97 101
L 1 4 13 22 31 34 43 52 88 97
R 8 17 53 62 71 74 83 92 101 104
```

A common mandatory multiple would have residue in A∩B={4,23,31,74,82,101}.
None lies in any of the three bridge intervals. Thus if a bridge skips a
multiple jp, that multiple can be assigned to a side on which it is
not mandatory. For p larger than the bridge length, it can skip at most
one such multiple. At the leading scale there is therefore no gain in
placing the switch on a multiple versus placing it between multiples.

## Coefficient and proof

For each seam set S, take S_p={j mod 105 : jp mod 105 in S}. The
confined coefficient is the maximum circular successive gap in the
four S_p. For switching, write a(j) for the last A_p index <=j and
b(j) for the first B_p index >=j+1, with periodic unwrapping. Take
the maximum of b(j)-a(j) over j mod 105. G is the larger of the
confined and switching coefficients.

For the upper bound, a walk must stop at every mandatory multiple
on the side it is following. Initial and final transient portions
have bounded length since they cannot contain a cycle; a bridge
can be placed between consecutive multiples or assigned a side as
above. A walk with residue class 1 or 2 is already bounded on the
105-wheel. The cycle density bound follows by erasing simple loops,
which are all internal to one cyclic component.

For the lower bound choose an optimizing interval [a(j)p,b(j)p]
and place any of the three bridges well inside (jp,(j+1)p), with its
required residues. Begin shortly after the previous mandatory multiple
and end shortly before the next one. For each intervening multiple
on each side, that side's component has an internal edge strictly
crossing it (the definition of nonmandatory). Use that edge with
the proper integer translation. Between successive crossings and
the chosen bridge, connect endpoints through the base vertex of a
densest 105-displacement loop, using bounded directed paths within
the relevant component. Their end residues guarantee that the
remaining distance is a multiple of 105, so fill it with those loops.
For sufficiently large p there is room for every bounded connecting
path. There are uniformly at most 210 intervals and crossings, so
the bounded displacement and cell errors are uniform. The confined
case is the same construction without the bridge.

### Arithmetic replay given those four seam sets

```python
from math import gcd
def coefficient(p,A,B,L,R):
    def stop(S,j,d):
        while j*p%105 not in S: j+=d
        return j
    conf=max(stop(S,j+1,1)-j for S in (A,B,L,R)
             for j in range(105) if j*p%105 in S)
    switch=max(stop(B,j+1,1)-stop(A,j,-1) for j in range(105))
    return conf,max(conf,switch)
T=[coefficient(p,A,B,L,R) for p in range(1,105) if gcd(p,105)==1]
assert len(T)==48 and sum(x<y for x,y in T)==24
assert min(y for x,y in T)==15 and max(y for x,y in T)==62
assert coefficient(22,A,B,L,R)==(47,62)
```

### Three archive comparisons

* [Two-page crossing through endpoint interleaving](https://github.com/eliottcassidy2000/math/blob/a77627bdf4ddff02d675412ef149c909307ce02e/04-computation/crossing_number_even_graph_metagraph_macmini_S7.py):
  an obstruction is passed only if it lies strictly between the two
  ends of the relevant edge; comparing only the endpoint labels misses it.
* [Fibonacci interleaved strands](https://github.com/eliottcassidy2000/math/blob/a77627bdf4ddff02d675412ef149c909307ce02e/04-computation/fibonacci_interleaving.py): splitting by a strand
  distinguishes flows, but here switching is directed and has only
  three realizations, not a symmetry exchanging strands.
* [Stechkin trihexagonal region conflicts](https://github.com/eliottcassidy2000/math/blob/a77627bdf4ddff02d675412ef149c909307ce02e/04-computation/experiments/stechkin_refined_conflict_graph_20261012a.py): determine the
  exact finite intersection graph before drawing conclusions about the
  continuous scale. Here the seam intersection is checked before
  multiplying the surviving interval by p.

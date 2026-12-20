# What 11 removes from the cap-nine depth-three wheel

This is a coarse-graph replay of [Parmenides's depth-three ceiling](https://github.com/eliottcassidy2000/abstract-structures/blob/c7498d876d22b8edb768f9b46cc3ed1e6b052e29/abstract-concepts/gilbreath-depth-three-positive-cap-nine-wheel-cutoff.md). It keeps one bit mask per 105-wheel vertex, not a graph on 1155-wheel states. It also isolates exactly which recurrent components are killed.

Use half-coordinates and a state (u,a,b,c) recording the final site mod 105 and its last three gaps. Write D(a,b,c)=||a−b|−|b−c||. Keep the four sites that are units mod 105, and restrict D to one of three residue lanes mod 3. Append d in [1,9] only if the new site is a unit, the lane is unchanged, and the exact D changes.

There are 1211, 980 and 626 coarse vertices. Only lane 0 has cyclic strongly connected components. Four components occur, with (vertices, internal edges) equal to (61,74), (61,74), (29,30), (29,30). Each equal-size pair is exchanged by reversing the word and negating site coordinates. The largest components have 13 branching vertices each; the smaller ones have one each. This rules out treating the whole recurrent part as repetitions of the single marked 105-displacement loop.

## Exact prime-11 action

Bit j records whether *some* word ending at a coarse state can end at residue j mod 11 without any site being 0 mod 11. Initialize each mask to all ones except positions 0,c,c+b,c+b+a modulo 11. On an arc labeled d, rotate the predecessor mask by d and clear bit zero. Merge incoming masks with OR. Inductively this is exact, since mod 11 is coprime to 105 and the only new site is the terminal site. This is the marked displacement construction from the [Collatz archive](https://github.com/eliottcassidy2000/math/blob/7d4a8cea3c7cfc17553cd1219989219c8653fccd/04-computation/experiments/collatz_bott_marked_periodicity_20261007d.py), with a forbidden return phase instead of a stopping boundary.

Restricted to the large SCCs, survival lasts at most 27 appended cells. Restricted to the small SCCs, it lasts at most 17. The two global length-28 survivors have terminal (u,a,b,c; mod-11 bit) = (47,3,7,3;9), (13,4,8,9;2), both outside all cyclic SCCs. This does not claim that all extremal paths stay outside the recurrent components.

Independent Python replay (SCCs via mutual reachability on the coarse graph):
```python
from math import gcd
from itertools import product
def G(r):
    unit = lambda x: gcd(x,105)==1
    D = lambda a,b,c: abs(abs(a-b)-abs(b-c))
    out = {}
    for u in range(105):
        if not unit(u): continue
        for a,b,c in product(range(1,10), repeat=3):
            if D(a,b,c)%3!=r or not all(map(unit,[u-c,u-c-b,u-c-b-a])):
                continue
            out[u,a,b,c] = [(((u+d)%105,b,c,d),d) for d in range(1,10)
                            if unit(u+d) and D(b,c,d)%3==r
                            and D(b,c,d)!=D(a,b,c)]
    return out
def recurrent(g):
    back={u:[] for u in g}
    for u,A in g.items():
        for v,d in A: back[v].append((u,d))
    def reach(u,adj):
        S={u}; Q=[u]
        while Q:
            for v,d in adj[Q.pop()]:
                if v not in S: S.add(v); Q.append(v)
        return S
    todo=set(g); data=[]
    while todo:
        u=next(iter(todo)); C=reach(u,g)&reach(u,back); todo-=C
        if len(C)>1: data.append(C) # all arcs have nonzero displacement mod 105
    return data
def lifetime(g,V):
    F={}
    for z in V:
        _,a,b,c=z; F[z]=2047
        for x in (0,c,c+b,c+b+a): F[z]&=~(1<<(x%11))
    depth=0
    while True:
        P={}
        for u,M in F.items():
            for v,d in g[u]:
                if v in V:
                    B=((M<<d)|(M>>(11-d)))&2046
                    if B: P[v]=P.get(v,0)|B
        if not P: return depth,F
        F=P; depth+=1
g=G(0); n,s= lifetime(g,set(g))
assert n==28 and s=={(47,3,7,3):512,(13,4,8,9):4}
assert sorted((len(C),sum(v in C for u in C for v,d in g[u]),
               lifetime(g,C)[0]) for C in recurrent(g)) == [
    (29,30,17),(29,30,17),(61,74,27),(61,74,27)]
assert [len(G(r)) for r in range(3)]==[1211,980,626]
assert all(not recurrent(G(r)) for r in (1,2))
assert [lifetime(G(r),set(G(r)))[0] for r in (1,2)] == [9,6]
```

This is a finite interior calculation, not an inference about the prime-2 wall. The same rotate-clear-OR operation works for any coprime new modulus whose allowed residues are fixed. Multiple new primes may be handled with one mask on their product; separate masks need not certify the same fine phases on the same walk.

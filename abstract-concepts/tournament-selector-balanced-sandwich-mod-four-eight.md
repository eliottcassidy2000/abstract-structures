# The tournament selector has a balanced-sandwich equality case

Here every directed tournament edge has gain +1. A potential labels vertices in Z/m, and u→v matches when f(v)−f(u)=1. Give each edge unit price. At m=2 the matching edges are exactly an ordinary cut, regardless of orientations. At m≥4, matching edges form a subgraph of a blow-up of the undirected cycle C_m, so they are triangle-free and have at most floor(n²/4) edges.

For **m≥5**, equality holds exactly when there is a balanced bipartition A|B such that every vertex of A either beats all of B or loses to all of B (allow swapping A and B). Indeed equality in the triangle-free edge bound forces a balanced complete bipartite matching graph. If one shore uses two different potential values, their common neighbor set in C_m has at most one element; hence the opposite shore is constant. The variable shore is restricted to the two neighboring values, and the direction relative to the constant shore chooses between them. Conversely, label the constant shore 0 and give the variable shore −1 for vertices beating it and +1 for vertices losing to it. This same integer potential reaches the ceiling for every modulus ≥4 and for mod 2. In particular transitive tournaments have no mixed precision premium at any binary depth: take an initial balanced cut in their total order. Strong connectivity is a separate question; the archive's [strong connectivity cut theorem](https://github.com/eliottcassidy2000/math/blob/2dc90de911f1b7c4e4d4d68a0e1d702cda1f69ec/01-canon/theorems/THM-330-sc-cut-theorem-tiling-model.md) uses a named base path, which the selector potential does not impose.

**Mod 4 genuinely differs.** Opposite vertices of C4 share two neighbors, so a matched balanced cut can use two phases on *both* shores. Equivalently, the binary matrix of crossing orientations is a row-label XOR a column-label, up to a constant: with phase 2x_i on the first shore and 1+2y_j on the second, the direction is from first to second exactly when x_i=y_j. This is equivalent to even orientation parity on each 2×2 submatrix of the cut. The sandwich condition asks instead for the matrix to depend on just one of its coordinate labels.

At n=5 the mod-4 ceiling is always six. Exactly 264 of the 1,024 labeled tournaments fall to five matches at mod 8. The other 760 have a balanced sandwich. One drop witness uses the increasing orientation except for the arcs 2→0 and 4→0. Despite the drop, all five-vertex tournaments admit a common optimizer at mod 2,4,8. At n=4, the optimum pairs for mod 4,8 are (4,4) for 48 labeled tournaments and (3,3) for 16; so n=5 is the first drop.

Exact replay (normalize one phase to zero by translation):
```python
from itertools import combinations, product
from collections import Counter
def census(n):
    E=list(combinations(range(n),2))
    out=Counter()
    for t in range(1<<len(E)):
        A=[(v,u) if (t>>i)&1 else (u,v) for i,(u,v) in enumerate(E)]
        opt=[0,0,0]
        best=0
        for a in product(range(8),repeat=n-1):
            f=(0,)+a
            s=[sum((f[v]-f[u])%m==1 for u,v in A) for m in (2,4,8)]
            best=max(best,sum(s))
            opt=[max(x,y) for x,y in zip(s,opt)]
        out[tuple(opt),best]+=1
    return out
assert census(4)=={((4,4,4),12):48,((4,3,3),10):16}
assert census(5)=={((6,6,6),18):760,((6,6,5),17):264}
```

The accepted-edge graphs and the common potential here belong to a gain-graph test. The result neither identifies the source Lean objects with tournaments nor solves Chan–Pak.

# Corrected: a weighted diamond repair can require twice the fewest base edits

This supersedes the initial census in `tournament-diamond-weighted-repair-switch.md`. A JavaScript bit mask was truncated to 32 bits although the board has 35 quartets. Arrays of named quartets below avoid that error. Every repair size is even: each five-set sees an even discrepancy, and summing over five-sets counts each changed quartet three times.

Use the seven-vertex 4-graph H with marks
`0126 0156 0246 1236 0135 0145 0234 0245 1234 1235`.
A diamond is a 4-vertex principal minor whose skew tournament Pfaffian has absolute value 3. Blow up vertex i to a clone class of size w_i; only transversals over marked quartets are marked.

The edit optimum is the minimum, over tournament diamond supports D on seven vertices, of
```
sum_{Q in H xor D} product_{i in Q} w_i.
```
For the lower bound, choose one vertex uniformly and independently from each class. Expected product-weighted discrepancy on the transversal equals the total number of erroneous cross-class quartets, which is bounded by the total edit distance. Every transversal restriction is a tournament, so the expectation is at least the minimum. For the upper bound, realize the minimizing tournament by transitive clone classes. All nontransversals have absolute Pfaffian 1 (two twins against two external vertices make the two cross terms cancel; three or four vertices in one class give a transitive quartet).

## Exact weighted switches

| Sizes of classes 0 through 6 | Weighted optimum | Base edits in every optimum | Best four-edit cost |
| --- | ---: | ---: | ---: |
| 1,1,1,1,1,1,1 | 4 | 4 | 4 |
| 2,2,1,1,1,1,1 | 10 | 4 or 6 | 10 |
| 2,1,2,1,1,1,2 | 12 | 4 or 6 | 12 |
| 5,7,3,2,5,1,2 | 404 | 8 | 420 |
| 20,19,17,8,4,2,1 | 9842 | 8 | 10982 |

The first row has six distinct closest supports. The next rows have six, four, one, and one minimizing supports respectively. Its difference set is
`0156 0236 0246 0356 0456 1236 1246 1256`.
This calculation does not assert that eight is the largest possible winning support size as weights vary.

One can reconstruct the test with a single switching chart. Conjugating the skew matrix by a diagonal sign matrix preserves Pfaffian absolute values, so choose vertex 6 as a sink: all A[i,6]=+1 for i<6. Enumerate the remaining 15 signs. For sorted i<j<k<l, the Pfaffian is A[i,j]A[k,l]−A[i,k]A[j,l]+A[i,l]A[j,k]. The following is a full replay, independent of any stored census.

```python
from itertools import combinations, product
from math import prod

edges = list(combinations(range(6), 2))
quads = list(combinations(range(7), 4))
target = set("0126 0156 0246 1236 0135 0145 0234 0245 1234 1235".split())
repairs = set()
for signs in product((-1, 1), repeat=len(edges)):
    a = dict(zip(edges, signs))
    a.update({(i, 6): 1 for i in range(6)})
    diff = []
    for i, j, k, l in quads:
        pf = a[i,j]*a[k,l] - a[i,k]*a[j,l] + a[i,l]*a[j,k]
        q = (i, j, k, l)
        if (abs(pf) == 3) != ("".join(map(str, q)) in target):
            diff.append(q)
    repairs.add(tuple(diff))

assert len(repairs) == 8563 and min(map(len, repairs)) == 4
assert all(len(d) % 2 == 0 for d in repairs)
tests = [
    ((1,1,1,1,1,1,1), (4, {4}, 6, 4)),
    ((2,2,1,1,1,1,1), (10, {4,6}, 6, 10)),
    ((2,1,2,1,1,1,2), (12, {4,6}, 4, 12)),
    ((5,7,3,2,5,1,2), (404, {8}, 1, 420)),
    ((20,19,17,8,4,2,1), (9842, {8}, 1, 10982)),
]
for w, expected in tests:
    scores = [(sum(prod(w[i] for i in q) for q in d), len(d))
              for d in repairs]
    best = min(s for s, k in scores)
    sizes = [k for s, k in scores if s == best]
    assert (best, set(sizes), len(sizes),
            min(s for s, k in scores if k == 4)) == expected
```

The three analogies are the ribbon-clone matching method (random transversal lower bound), V4 graceful star-circuit receipts (a named set of changed quartets), and the trapped 27/125 tournament landscape (a cheap repair can require more flips under another cost). The weighted tournament support result is separate from Erdős #151 and from any prime-gap conjecture.

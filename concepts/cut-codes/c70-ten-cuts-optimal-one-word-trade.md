# The 70-cycle has ten cuts: one trade is necessary and sufficient

In the fixed pooled model a signature is attached to each edge of the cycle. A closed packet has XOR zero, so the coordinate supports integrate to vertex cuts. Pairwise signature distance at least three distinguishes zero from two marked edges despite one wrong read. The 70-cycle takes **exactly ten** reads: nine would allow at most floor(512/10)=51 signatures by sphere packing, whereas the witness below gives ten.

The [primary maximal-code catalogue](https://users.aalto.fi/~pat/72.html) contains all 562 classes of length-ten, 72-word, distance-three codes. In those representatives the full XOR has weight 0 in 160 cases, 1 in 107, and 2 in 295. Deletion of just two words could close a packet only if their distance were that weight, contradicting minimum distance three. This is invariant under translation and coordinate permutation because 72 is even. It shows that no closed 70-word packet extends to a 72-word book, but not that it cannot exist.

In one maximal representative (one-based catalogue record **38**), the full XOR is 1. Remove the three words 42, 105, 291 and add 353. The new word is exactly their XOR with 1, and all its old distance-violating neighbors are among the removed words. The result is therefore closed and still has distance at least three. One insertion is the least possible edit beyond deletions from a maximal book. This distinguishes the 70-edge case from the [genuine nine-cut closure gap at 38](https://github.com/eliottcassidy2000/math/blob/431c09b52e6a8ce36b3a73d9a23fe2b9a7e87551/research/pooled-cycle-nine-cut-interval-and-thirty-eight-gap.md).

```python
from pathlib import Path
from itertools import combinations
from functools import reduce
from collections import Counter
from operator import xor
# Download https://users.aalto.fi/~pat/opt/72.txt to 72.txt.
p=list(map(int,Path('72.txt').read_text().split()))
assert p[:2]==[562,10] and len(p)==2+562*73
A=[]
for i in range(2,len(p),73):
    assert p[i]==72
    book=p[i+1:i+73]
    assert len(set(book))==72 and all(0<=x<1024 for x in book)
    assert all((x^y).bit_count()>=3 for x,y in combinations(book,2))
    A.append(book)
assert Counter(reduce(xor,B).bit_count() for B in A)=={0:160,1:107,2:295}
B=A[37]
assert reduce(xor,B)==1 and {42,105,291}<=set(B) and 353 not in B
C=(set(B)-{42,105,291})|{353}
assert len(C)==70 and reduce(xor,C)==0
assert all((x^y).bit_count()>=3 for x,y in combinations(C,2))
cols=[tuple(x>>j&1 for x in sorted(C)) for j in range(10)]
assert len(set(cols))==10 and all(any(c) for c in cols)
```

The deletion impossibility uses catalogue completeness; the 70-word existence uses just the verified witness. The transferable move is to first detect the closure deficit, then replace precisely the local conflicts of the word that cancels it. No claim about raw table products or Gilbreath follows from a pooled cut alone.

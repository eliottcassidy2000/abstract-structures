# Erasing comparisons makes the gluing radius grow like a square root

The [four-type gluing test](https://github.com/eliottcassidy2000/abstract-structures/commit/ddbd9bb2c7ec42168588a05f8cf9250275d4be39) and [named-occurrence repair](https://github.com/eliottcassidy2000/math/commit/247086fb0031fd8c97bd8067088262304970a986) leave a different question: if we keep all occurrences but erase up to k comparisons, does a four-read obstruction still suffice? For distinct hot amplitudes the exact threshold for an induced directed cycle of length l≥5 to be a shortest obstruction is
```
k ≥ l(l−3)/2 − (l−1) = (l²−5l+2)/2.
```
In particular two erased comparisons already allow a shortest directed five-cycle. Arbitrarily long obstructions are possible but cost quadratically many erased reads. This is a partial-order comparison model, not a reorder of a prime tape.

A shortest directed cycle cannot contain a chord. On its l vertices there are l(l−3)/2 candidate chords. In the original dependency graph missing relations are consecutive pairs of amplitudes, and at most l−1 such pairs exist on those l distinct vertices. All other chord relations must have been erased, proving the lower bound.

For equality use l consecutive hot types. At l=5 take the step-two cyclic ordering of their indices modulo five. For l≥6 take the odd indices in increasing order followed by the even indices in increasing order, using labels 1 through l. Every cycle edge then has gap at least two, including both wrap and joining edges, so every one of the l−1 originally missing comparisons is a chord. Erase the other chords and orient the resulting cycle consistently; it is the shortest and only simple directed cycle. Partial gluing fails exactly there. The distinctness assumption matters: this bound does not price erasing edges among repeated occurrence labels.

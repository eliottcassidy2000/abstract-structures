# Shortest selectable periodic compressors: exact three-driver cores

The [complete signed quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/508305e3ae86343538af39e104d4b35d1ae2df9e/abstract-concepts/gilbreath-selectable-fold-exact-signed-residue-quotient.md) gives the optimal image size g+1 for a selectable integer alphabet of gcd g. The [periodic construction](https://github.com/eliottcassidy2000/math/blob/0b85288b9316d32c151d4370a00a5d2aabd9c4a0/research/hadamard_gilbreath_sparse_alphabet_sign_quotient_complete_20261214.md) attains it with a repeated word. Here is an exact test for whether a period of length one, two, or three can do it.

For positive letters sorted a≤b≤c, the eventual whole-interval core of a repeated three-letter block has width:
- |c−a−b| if c≠a+b, in **every** order;
- the middle letter of the block after rotating its largest letter to the last place, if c=a+b. Thus the two orientations can give widths a and b.

## Proof (width is unaffected by rotation)

The [periodic core](https://github.com/eliottcassidy2000/math/commit/5e2f555f013247526084496c25fa25592580e2c9) consists exactly of the points fixed by the double return. For maps P and Q, the map P from the periodic points of QP to those of PQ has inverse Q composed with the inverse of the return on the periodic set. Both directions preserve distances, since the elementary maps are nonexpansive and the return on its periodic set is an isometry. This proves rotation invariance of core width; both orders can therefore be studied with c last. Work on the invariant real interval [0,c], which attracts every bounded initial bank under repetition.

For (a,b,c), the return is c−||x−a|−b|. Its pieces are:
```
[0,a]:     c−b+a−x
[a,a+b]:   x+c−a−b
[a+b,c]:   c+a+b−x
```
Intersect these pieces with [0,c]. If c<a+b, the upper piece is empty and points above a translate downward until they enter the reflected invariant interval [c−b,a] (points below c−b first reflect above a). If c>a+b, points in the first piece enter the middle or upper piece, and the middle translates upward into the reflected interval [a+b,c]. If c=a+b, the return is the identity on [a,c] and the lower reflection sends all points into it.

For (b,a,c), put d=c−a−b. On the successive intervals cut at b−a,b,b+a, the return is
```
x+c−b+a ;     c+b−a−x ;     x+d ;     c+a+b−x.
```
If d<0, the invariant reflected interval is [c−a,b]. The increasing translation on the first piece leaves it in finite time; points below the reflected interval in the second piece map above b, and the translation above b leads back into the reflected interval. If d>0, the first two pieces feed the upward translation, which ends in the reflected interval [a+b,c]. If d=0 the identity interval is [b,c]; all lower points enter it. This proves the width formula. Exact endpoint iteration checked 15,540 sorted triples and orientations with c≤35.

## Short-period decision

A one-letter block has width equal to that letter. A repeated-letter two-block has the same width as one letter; two distinct letters give width equal to their difference. A zero driver can be discarded. Thus an optimal period has length one if E contains g; otherwise length two if there is a pair differing by g. If both tests fail, a period of length three exists exactly when the alphabet contains a triple a≤b≤c (repetition allowed) with |c−a−b|=g. The equality case c=a+b cannot help unless one of its letters already equals g.

For E={6,10,15}, the shortest optimal period really has length three: no letter or pair difference is 1, but 6+10−15=1. The displayed order leaves exactly [5,6]. This is an exact period-length criterion for a selectable driver system, not any assumption about consecutive prime gaps.

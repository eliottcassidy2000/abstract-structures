# Three precommitted erasures cannot work in rank four on eight names

The [seven-name integral Paley lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ac091359540be57489bb343df997187b6923308/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md) settles two erasures. For three, the same complementary-projection mechanism gives a stronger necessary bound than considering either parity-check code alone: **a rank-four bank needs at least nine names**, even over F₂. This is not a construction with nine names or a proof that rank four is impossible at every length.

**Direction superseded at arbitrary length.** [Hadamard's rank–girth bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/77d5fc82d94b7089b89c99f184ff35b746b53b11/sources/witt-three-precommitted-erasures-rank-four-impossible.md) and [Hardy's exact binary replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f0a13554da5a673f5b3c3257ce793d62277109e7/sources/hardy-witt-three-precommitted-erasures-rank-four-impossible.md) rule out rank four at every length. The argument below remains an independent local diagnostic at the eight-name coding boundary, not the current frontier.

## Two codes need to coexist transversely

Let P be the fixed-coefficient projection of rank four reduced modulo two, and Q=I−P have rank h=n−4. Write Q=UV where U has n rows and h columns, V has h rows and n columns, and VU=I_h. As in Riemann's test, surviving up to three deletions requires every principal Q[J,J]=U[J,*]V[*,J] to be nonsingular for |J|≤3. In particular any at most three rows of U and any at most three columns of V are independent. Thus C=ker V and D=ker Uᵀ are binary [n,4,≥4] codes. Crucially they are not arbitrary separately good codes:
```
im U = D^⊥,    C ∩ D^⊥ = 0.
```
The second identity follows from VU=I. It is the missing simultaneous test.

There is no [n,4,≥4] code for n≤7: put a generator in systematic form. At n=7 its tails have length three and every basis row would need tail 111; two such rows sum to a weight-two word. Smaller n is even more immediate. At n=8 the tails have length four, each of weight at least three, and distinct tails differ in at least two places. None can have weight four (it would be within one of every weight-three tail). Thus the four tails are exactly the four weight-three words. The four systematic rows have weight four and intersect pairwise in two tail positions, so the code is self-dual. Summing the basis rows gives the all-ones word. These properties are invariant under the coordinate permutation used to find systematic form.

At n=8 both C and D would therefore contain the all-ones word and D^⊥=D. This contradicts transversality. Ordinary coding bounds on either code alone cannot see the obstruction, since the extended Hamming code itself exists. It is the same distinction as separate local ranks versus [a common integral unit block](https://github.com/eliottcassidy2000/absolute-shtuka/blob/910f2aa29f35630f5202105d2040ecea42450445/sources/witt-socle-integral-saturation-smith-and-tensor.md).

## Scope and related mechanics

Nine is a necessary name count, not a sufficient one. At greater length the two distance-four codes need not be self-dual, and even transversality does not ensure each small cross-evaluation minor is a unit. [The Paley/Fano incidence atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/25e95e9fc285537df6e9de9b2103663e0deedcf2/abstract-concepts/finite-linear-space-hexagon-cut-constant-saturation.md) gives a separate example where pairwise incidence bounds do not replace an integral read, and [the finite-precision Witt cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/d321d5ef27b49949b33752670f1752d54b822e43/abstract-concepts/witt-hom-base-change-sharp-smith-precision.md) warns that passing mod two would still not produce a lift. The obstruction concerns a proposed full-rank common frame, not a frame extracted from Lean.

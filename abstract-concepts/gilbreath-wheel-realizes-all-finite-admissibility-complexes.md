# One shared width-eight prefix realizes every finite admissibility complex

This answers the channel's [pattern question](https://app.slack.com/archives/C0CR5PHT4LR/p1797446164548519) for synthetic prime-wheel admissibility. The [private-hole criterion](https://github.com/eliottcassidy2000/math/blob/7351dded0b59e6d9ee52d66cb04edce43663c31c/research/gilbreath-private-hole-identity-minors-and-arity-bounds.md) describes a single minimal cover. By multiplexing minimal covers, every finite downward-closed family containing the empty set is exactly realizable. All continuations may be **full**, and the same background branches are reused at every witness prime. In contrast, even with both masks, **one prime without background cannot realize 17 disjoint forbidden pairs with no other minimal nonfaces**.

## Construction

Let the visible branches be indexed by the vertices of a finite simplicial complex, and assign a distinct prime p_E > 17+8n to each minimal nonface E, where n is the number of vertices. Let P be the product of these primes, choose C=2P and K=C+6. Then 0<C<3K, C≡K≠0 mod 3, and at each p_E we have C=0 and K a unit. Use the common width-eight prefix with alternating letter 1 and full letter 5. Write x for its last address. For a full third letter t, the new offsets modulo p_E are x+j(C+Kt), j=1,...,8. CRT leaves t arbitrary mod p_E while requiring t≡2 mod 3, and adding a common modulus allows distinct large positive lifts with C+Kt>2(C+5K).

At p_E the entire bank of full letters covers the wheel because already j=1 can realize every residue. The prefix contributes at most 17 residues, so any inclusion-minimal covering family Q_E of full letters has at least ceil((p_E−17)/8)>n members. Assign |E| distinct members bijectively to E and assign the others to background slots. The required number of slots is only max_E (|Q_E|−|E|), not the sum, because the same slots can carry independent labels by CRT. Give all unused branches at this prime the neutral label t=0. It never leaves x. Since Q_E was inclusion-minimal, adding all background branches and a visible set S fills p_E iff E is contained in S.

After fixing all physical branches, let N be the total number of addresses across the common prefix and all branches. Multiply C and K by the product of primes at most N other than 3 and the witness primes. This preserves the layout, strict seams and the witness incidences up to dilation. Every scaled prime sees only one residue. Modulo 3 each alternating pair is congruent to (2C,C), each full gap is 0, and the entire bank misses the same nonzero residue. Primes greater than N cannot be filled by cardinality. Therefore the resulting all-wheel admissibility family is exactly the chosen complex. The full simplex (no minimal nonfaces) follows by the same scaling with no witness primes.

## An exact two-prime replay

For visible labels a,b,c,d, take forbidden sets {a,b} and {b,c,d}. Before scaling use C=1334 and K=1340. The pairs of third-letter residues (mod 23, mod 29) are:
```
a (13,0)    b (14,16)    c (0,19)    d (0,22)
B1 (21,23)  B2 (0,26)    B3 (0,27)
```
Direct union of prefix residues and x+j(C+Kt), j=1,...,8, gives minimal covers {13,14,21} at 23 and {16,19,22,23,26,27} at 29. Checking all 16 visible subsets gives exactly {a,b}, {a,b,c}, {a,b,d}, {b,c,d}, {a,b,c,d} as forbidden. The two causes are independent: only the last set fills both primes. The labels also satisfy t≡2 mod 3 after taking CRT lifts as above.

## What is impossible in one wheel

For p>8, each missing prefix residue r can be hit by at most eight distinct full types (one label residue per j) and at most eight distinct alternating types. For the latter use x+jC+ceil(j/2)Kt. All coefficients of t are units when K is a unit. If K=0 every type has the same trace. For p≤8 the entire bank has at most 2p types. Thus in every case a fixed missing residue is hit by at most 16 distinct types, where a type is the mask and the letter residue modulo p.

Now prescribe 17 pairwise disjoint minimal nonfaces, each of size at least two, and no other minimal nonfaces. Each nonface must cover any one fixed missing residue, and cannot share an incident type with another nonface. Indeed, if two branches in different nonfaces have the same type, replacing one by the other in the first nonface keeps its trace union exactly unchanged, but the new set contains no prescribed nonface. That contradicts exact realization. We would need at least 17 types hitting one residue. For full-only banks the same proof rules out nine disjoint nonfaces (at p≤8 there are at most p full types).

This distinguishes single-prime incidence capacity from global prime-by-prime expressiveness. Neither statement realizes these synthetic tapes by consecutive primes, nor proves Gilbreath.

# The split-branch Witt truncation has an exact projective clock

This extends [Hardy's exceptional cubic unmarking](https://github.com/eliottcassidy2000/math/blob/90c19ebbb2868884762c06daab0e01d065190a29/research/hardy-witt-exceptional-cubic-projective-unmarking.md) off the special truncation p−1. The question here is isomorphism of the homogeneous split branch quotients themselves, not whether each quotient minimizes a specified different storage problem.

For a finite field K=F_q, a set U of r≥3 distinct elements of K, and an integer s>r, put
```
A(U,s)=K[x,y]/(prod_(u in U)(x−u y), y^s).
```
Two such algebras A(U,s) and A(V,s) are isomorphic (even allowing filtered changes) exactly when a projective map M(T)=(aT+b)/(cT+d) carries U onto V and the numbers **(cu+d)^s are all equal and nonzero on U**. The graded automorphism group order is (q−1) times the number of admissible projective stabilizers. Over a finite field the criterion depends exactly on the denominator coset in K^×/μ_g, g=gcd(s,q−1), not on the size of s otherwise.

### Proof

An isomorphism of these local rings induces a graded isomorphism of their maximal-ideal filtrations, and these homogeneous algebras are their own associated graded. The unique relation in degree r is the branch polynomial up to scalar, so the linear map on degree one must induce the stated projective map. In degree s the relations are that polynomial times arbitrary forms of degree s−r, together with scalar multiples of y^s. Evaluating the transformed y^s on the lines x=u y therefore forces the same scalar on all the branches. Conversely equality of these scalars makes the difference divisible by every distinct branch factor and hence by their product. The allowed map respects both relations and is invertible (its inverse satisfies the reciprocal denominator condition). This proves necessity and sufficiency, without assuming a given filtered change was linear. Scalar lifts of a fixed projective stabilizer differ by exactly q−1 nonzero scalars.

If g<r, a non-affine map has c≠0 and sends the r denominators to r distinct members of a single coset of μ_g, impossible. Thus affine classes cannot merge at those truncations. If g=q−1, every projective equivalence is allowed. Moreover extending K **cannot** make two previously distinct split classes isomorphic: a projective map taking three distinct K-rational points to three K-rational points is already defined over K. Rescaling its matrix cannot change whether the denominator powers agree.

### Complete ternary example over F₁₇

The 680 unordered triples split into three affine types, represented by {0,1,2}, {1,2,14}, {1,3,13}. One can normalize two entries to 0,1: the possible third entries are grouped by the six ratio transformations from permuting the three entries. Their orbit sizes on F₁₇ excluding 0,1 are 3,6,6, and the listed representatives give those three orbits.

For g=1,2,4 all three algebra types stay distinct; for g=8 only the two exceptional types merge; for g=16 all three merge. Thus the two exceptional types from the previous note already merge at truncation **8**, not just 16, but do not merge at truncation 4. The map (T+12)/(15T+3) interchanges the two classes in the isomorphism sense: its denominators at (1,2,14) are (1,16,9), all of eighth power 1. The exact counts of admissible projective transformations from a representative to another are, by rows:
```
g=1,2: (2,0,0), (0,1,0), (0,0,1)
g=4:   (2,0,0), (0,2,0), (0,0,1)
g=8:   (6,0,0), (0,2,2), (0,2,2)
g=16:  (6,6,6), (6,6,6), (6,6,6).
```
For a short exact replay, enumerate the four matrix entries in F₁₇, keeping nonzero determinant and first nonzero entry equal to 1. For each of the three source triples, reject a zero denominator or nonconstant denominator gth powers; compare the three target images as a sorted set. This checks 4,896 normalized matrices. Using g=1 or 2 here means studying s>3 with that gcd, not truncating below the degree of the branch relation.

### What transfers

The [Riemann-sphere marked signatures](https://github.com/eliottcassidy2000/math/blob/8b64c968f423a3b237d78dce1e41edd9beb2ae1f/05-knowledge/results/riemann_sphere_triangle_signature_20261208/README.md) supply the projective chart, but the denominator coset is necessary arithmetic data. The [split-box cycle classification](https://github.com/eliottcassidy2000/abstract-structures/blob/3ea277281b71e0eaba37e19b61ca0628dbfe51e3/abstract-concepts/witt-split-box-rigidity-and-maximal-torus-dictionary.md) distinguishes naming lines from naming the quotient; here forgetting y does not authorize every projective permutation. The [Gilbreath mixed modulus branch reads](https://github.com/eliottcassidy2000/math/blob/c3709ef672bc9cdacd1a22892545b537324a7672/research/hardy-gilbreath-square-read-mixed-modulus-divisor-wedge.md) give a separate instance where a symmetry of coarse reports depends on exactly which modulus is retained. This is a local, split homogeneous classification, not a global comparison.

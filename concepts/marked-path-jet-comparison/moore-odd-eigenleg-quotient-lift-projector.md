# Resolving the two Moore eigenlegs after reduction at 3 and 5

Assume Moore-57. Work on the sum-zero lattice L over Z_(p), p=3 or 5, where 3250 is a unit at 3 but not at 5. **At 5 use the following argument on the sum-zero lattice itself, without treating its dot product as nondegenerate or projecting the ambient lattice onto it.** Write B=A+8I. On L, B²=15B. Put K=ker(B mod p), I=im(B mod p), and u=15/p. Then I⊂K.

For an integral representative x of a member of K, define D[x]=[Bx/p] in K/I. This is well-defined: changing x by py adds By; changing its residue by Bz adds uBz. The output lies in K, since B(Bx/p)=uBx. Applying D twice gives D²=uD. Thus K/I splits into its 0 and u eigenspaces, where u is a unit. On each, the test corresponds to the reduced exact eigenlegs:

- If x mod p passes Bx=0 mod p² for some lift x, then x−Bx/15 is an exact rational −8 eigenvector with a denominator prime to p and has the same residue. Conversely an exact lift passes mod p².
- Apply the same statement to 15I−B for the +7 leg. The lifting tests are therefore D[x]=0 and D[x]=u[x], respectively, with no further obstruction at higher powers.
- The joint residues are exactly I. An element By reduces from the +7 leg, and −(15I−B)y reduces to the same value from the −8 leg. Conversely equal residues of exact lifts v_+,v_- give Bw=u v_+ for w=(v_+−v_-)/p, certifying image membership mod p.

The reduced exact legs have dimensions 1729 and 1520 because their integral lattices are saturated. Writing r=rank(B mod p), the split quotient therefore has leg dimensions 1729−r and 1520−r. In characteristic 3 the inherited dot product on K/I is nondegenerate: the sum-zero dot product is nondegenerate, and K=I^⊥ by self-adjointness. The two legs on the quotient are orthogonal since D itself is self-adjoint by lifting the bilinear form to integers. No analogous nondegeneracy is claimed here at 5.

## The 76-site case

In [Gauss’s equality plane](https://github.com/eliottcassidy2000/math/blob/7ee891539f783ba93698d2d614e6f37342e5bc87/research/gauss-moore-weight76-integral-rail-plane.md), Bz=9z+3t and Bt=18z+6t. At p=3 the two quotient pieces of [z] are exactly [z+t] on the −8 side and −[t] on the +7 side. The −8 quotient piece is nonzero, since its squared norm is 76+456≡1; hence no +7 lift, independently verifying the obstruction. The +7 quotient piece has norm zero, so its norm cannot decide whether it vanishes. A −8 lift exists **if and only if** [t]=0 in K/I (the corrected image criterion). If it has any mod-nine lift, it has a single rational lift valid at every ternary depth, though the rational projection need not preserve support. The criterion does not decide whether [t] is zero in a hypothetical equality diagram.

## Archive comparisons
- [Squared-deck Smith wiring](https://github.com/eliottcassidy2000/math/blob/b93cd3ddd4d6ee0df77c1379064ff563ae1373c3/07-reflections/the-deck-is-a-smith-diagram-opus-S300.md): voltage, current, and integrality give separate tests on the same network. Likewise eigenleg membership and the congruence needed to divide by p are separate, with D recording the latter.
- [Petersen as the disjoint-pair graph](https://github.com/eliottcassidy2000/math/blob/d4fccf46c0d1594fe0ba8b5bdef14791cccbbf82/05-knowledge/results/petersen_moat.out): its diameter-two identity gives the identical construction at p=3 with eigenvalue gap 3 instead of 15. On its ternary sum-zero lattice the lifted leg labels are 0 and 1 (for adjacency shifted by +2), giving a concrete comparison graph.
- [Octahedral current atlas](https://github.com/eliottcassidy2000/math/blob/2b64ceb773532e14cf7355e75eab5aa335cb62aa/07-reflections/lrc14-octahedral-current-realizability-codex-s103.md): eight triangular faces have a global dependency and only seven independent curls. Likewise ambient modular kernel size alone is not the independent data for this lift; quotient out the image before testing the obstruction.

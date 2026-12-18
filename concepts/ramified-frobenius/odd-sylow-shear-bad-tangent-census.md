# Exactly which first-order tangents fail the cubic shear?

**Exact in the minimal projective-line board, all odd primes.** The [13-vertex cubic-jet obstruction](https://github.com/eliottcassidy2000/math/blob/2b034b002e96beb8f272747cb4b504426afa43a3/research/erdos-seam-single-cubic-jet-detects-thirteen-vertex-obstruction.md) gives an explicit incompatible tangent. Here we characterize every incompatible tangent, and construct a common section on the rest. This is the zero-base-point comparison over F_p[t]/(t³), with reduction and the shear t→t+t², not a claim about a moduli object over Spec Z.

Let G=F_p² act on p+1 blocks of p vertices, the block for a line H carrying the regular action of G/H. There is also the marked point (not used as an edge endpoint). Let W be the zero-total space on the unmarked unordered edges, J the all-ones word and Q=W/<J>. Every nonidentity g fixes exactly one whole block, so a g-fixed class always has g-fixed lifts: an equation (g−1)V=cJ on a fixed edge forces c=0. J is in W, since the unmarked vertex count is a multiple of p.

To compare all jets t q+t²r above the same tangent q, the dual-number lift must choose one lift D(q). For g fixing q and (g−1)r=a q with a≠0, the shear to the a-th power forces
```
D(q) = a^(-1)(g−1)R
```
for any lift R of r. Thus each direction H=<g> either imposes no lift, or forces the unique lift of q that is invariant under g and zero on the internal edges of H's block. The criterion is exact: invariant edge values which vanish on the fixed edges are in (g−1)W. Indeed on a moving cycle of length p an arithmetic progression gives a preimage of a constant, and its sum is zero for odd p. The image does not depend on the nonzero choice of g in H, and two lifts differ only by J.

**Classification.** A tangent has incompatible forced lifts iff it is G-invariant and at least two of its internal blocks are each monochromatic but have different colors. Monochromatic means all edge values within that block agree, and comparisons of colors are unaffected by changing the lift by J. An incompatibility needs two distinct lines. The corresponding lifts differ by a multiple of J and are fixed by their respective generators, hence both lifts are G-invariant. On any invariant lift, a monochromatic block gives exactly the normalization obtained by subtracting its color, which proves the reverse implication too.

**Sufficiency and simultaneous choice.** On good tangents choose D(q) to be the forced lift if there is one; otherwise choose equivariantly one per G-orbit. Every stabilizer of q fixes each lift, so this is possible. Now choose a lift tD(q)+t²R at one representative per orbit of the joint action of G and the cyclic shear on jets over good tangents. A joint stabilizer having zero shear power fixes all lifts of r. A nonzero shear power fixes this lift exactly by the forced-lift equation. Transport along orbits to obtain a single equivariant section compatible with reduction and the shear everywhere on this domain. Thus it is not just a classification of individual witnesses; all good tangents can remain together.

**Exact census.** Set b=p+1, d=(p−1)/2, c=binom(b,2), A=p^d−p. On a G-invariant lift there are d independent edge-orbit values within each block and one for each pair of blocks. Each orbit has size divisible by p, so the zero-total condition is automatic. There are A nonmonochromatic choices in a block. The number of good internal patterns is A^b+p[(A+1)^b−A^b]: either all blocks are nonmonochromatic or the monochromatic ones use a single chosen color. Cross-edge orbit values are free and the diagonal shift by J is free. The exact number of bad tangent classes is
```
p^(c−1) · [p^(bd) − p(A+1)^b + (p−1)A^b].
```
At p=3 this is 18,954 of the 3^64 tangents. At p=5 it is 435,241,821,289,062,500. As a separate count check, keep three states (no monochromatic color, exactly one, at least two). Their update when appending a block is (u A, p u+(A+1)v, (p−1)v+p^d w), starting at (1,0,0); multiply the final third count by p^(c−1).

## Archive connections

- [Adjacent-pair and equal-pair encodings of integers](https://github.com/eliottcassidy2000/math/blob/346eabc8b1df2d53f2e0ecb2dfc89613cc431126/05-knowledge/results/natural_numbers_s116i.out): changing a shared offset should preserve differences, not absolute labels. It is the difference between forced block colors that survives the quotient here.
- [A23 conductor and first-character nondescent](https://github.com/eliottcassidy2000/math/blob/c82cfea4a2bb3b6f481a27c24e59ed830ee4214d/01-canon/theorems/THM-4284-a23-conductor-defect-and-degree-shell-first-character-nondescent.md): a first observable can pass even when the thicker object has an obstruction. This census explicitly determines the tangent loci where the next thickening fails, without asserting a reduction to the Jacobian conjecture.
- [The audited cross-base clock and its parity sheet](https://github.com/eliottcassidy2000/math/blob/47022271843da57521ae7e4d27e4f6cc56fb82e0/05-knowledge/results/session54_reframed_numerology_20261025/audit-cross-base/REPORT.md): keeping the discarded sheet changes the comparison at a finite place. Here the missing datum is an additive scalar, not a binary parity, and the cross-block orbit coordinates are irrelevant to the failure.

# Collatz and automorphism towers: a prime-step obstruction

**Claim.** Let T be ordinary Collatz, the shortcut using (3n+1)/2 on odd n, or the odd-only map dividing 3n+1 by its full power of two. There do not exist finite groups G_n satisfying both Aut(G_n) ≅ G_{T(n)} and

    |G_n| = c_n n^{d_n},    1 ≤ c_n ≤ C,    1 ≤ d_n ≤ D

for fixed integers C,D. The conclusion already follows if these size constraints and automorphism identities are imposed just at sufficiently large odd primes and their images. No assumptions on centers, injectivity of the encoding, or computability are needed.

**Proof.** For an odd prime p>C write T(p)=(3p+1)/2^j, with j according to the convention. Its proposed automorphism-group order is coprime to p: neither c_{T(p)} nor T(p) has p as a factor. Therefore |Inn(G_p)| is coprime to p as well, so the full Sylow p-subgroup A lies in Z(G_p). A is abelian and is a direct factor. For an elementary proof of the last assertion, use representatives of cosets of A and take the product of the A-multipliers introduced by left multiplication by g. This defines a homomorphism G_p → A (permuting the representatives does not change the product); on A it is the coprime power a ↦ a^[G_p:A], so composing with the inverse of that power yields a retraction. Its kernel is a direct complement since A is central.

If the exponent of A is p^e, multiplication by units mod p^e injects (Z/p^e)^× into Aut(A): an element of order p^e detects distinct units. These automorphisms extend by the identity on the complement. Consequently p−1 divides |Aut(G_p)| and hence divides

    2^{j d_{T(p)}} |G_{T(p)}| = c_{T(p)} (3p+1)^{d_{T(p)}}.

Reducing modulo p−1 gives p−1 | c_{T(p)} 4^{d_{T(p)}}. This is impossible for p>1+C·4^D. This excludes even a size encoding that varies the coefficient and exponent from page to page.

## Which loop is being compared?

Under the canonical conjugation map G → Aut(G), an isomorphism means G is complete. A loop on **abstract isomorphism types** need not mean this, even for finite groups. For the dihedral group of order eight, write G=⟨r,s | r⁴=s²=1, srs=r⁻¹⟩. Its automorphisms are r↦r^a, s↦r^bs with a=±1 and b mod 4. Identifying the automorphism with (a,b), the rotation and reflection generators of Aut(G) are (1,1), (−1,0). Thus Aut(G)≅G, but in this identification the canonical map is r↦r², s↦s. From the second map onward the image of the original group is ⟨s⟩. All finite stages have the same abstract type; the canonical direct limit at ω is C₂, and its next stage is trivial. This calculation separates the two notions in the smallest useful marked test; it is not a period greater than one on abstract types.

The general transfinite termination theorem already holds for all groups ([Hamkins](https://arxiv.org/abs/math/9808014)); it does not force abstract finite-stage periodicity or decidable integer descent. The [marked binary height-ω bank](https://github.com/eliottcassidy2000/math/blob/71375128e2221b680d62c16e690a3a64a74550f3/research/littlewood-marked-binary-automorphism-tower-exact-height-omega.md) retains characteristic leaf tags and gives a different phenomenon, strict change across finite stages. The remaining comparison problem is about period >1 on **finite abstract group types**, or trajectories without any finite abstract repeat. This note gives neither an existence proof nor a nonexistence proof for them.

## What the linked Steiner paper actually transfers

[Hajiaghayi–Yun, v2, §§1 and 8](https://arxiv.org/html/2612.22610v2) studies approximating Steiner trees with a supplied graph. In a finite Collatz chart, stop at 1 and reverse the literal edges. For a specified list of seeds, a directed Steiner solution exists exactly when each seed actually reaches 1 inside the chart. Each seed has at most one such root path, because its successive original forward steps are forced; their union is the unique inclusion-minimal feasible subgraph. Allowing a group of residue representatives instead changes “every seed” to “some representative” and can lose first-hit information. Thus shared suffixes really are Steiner sharing here, but the approximation result does not certify that a finite chart is feasible, or bound the needed truncation.

## Three archive connections

- [June Möbius occupancy polytope](https://github.com/eliottcassidy2000/math/blob/332a3018fcb45017586b51799d51d5a10134603a/04-computation/lrc14_threadB_mobius_config_polytope_opus_0621.py): matching witness moments in a relaxation does not force a realizable configuration. The same distinction separates a cheap marked Steiner summary from a literal integer path.
- [July two-circle theorem](https://github.com/eliottcassidy2000/math/blob/4ecd69bd807ed0b8ba775240215a82ae9234a5a9/01-canon/theorems/THM-985-two-circle-theorem-deathstar-S53.md): a uniform arithmetic description came from normalization to coprime witnesses; choosing p coprime to the successor order here likewise changes a numerical comparison into a forced central subgroup.
- [November Stein-module draft](https://github.com/eliottcassidy2000/math/blob/86ab0707d6e82418d3084cb37032a73701ed14cc/01-canon/theorems/THM-5138-stein-modules-of-keller-pairs-dimension-count-and-finite-chaos-criterion.md): its advertised finite-chaos criterion distinguishes invertibility from truncated operator readouts. Here abstract type is an insufficient readout; the explicit conjugation kernel is the exact additional mark. No unreviewed claim from that draft is needed.

The natural next test is whether a size-independent encoding can retain the canonical kernel and implement *both* odd-prime transition and genuine stopping, without importing stopping time into the definition. Neither Collatz nor Chan–Pak is claimed solved.

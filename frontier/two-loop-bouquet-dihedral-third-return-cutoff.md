# Reversal changes the exact third-return cutoff for five small loop pairs

On two directed loops of coprime lengths 2<=a<b sharing one hub, identify primitive cyclic words up to reversal as well as rotation. Reversal is of the ordered *loop names*: the orientation within each named directed loop is unchanged. Let T be the last elapsed length with fewer than three such classes.

    T=ab+a+b
    except (2,3),(2,5),(3,5): add 1
    and (3,4): add 2.

Thus there are four exceptional pairs. The previously proved two-class cutoff is unchanged.

## Fixed content before elapsed length

At positive multiplicities (i,j), put u=min(i,j) and w=max(i,j). If u=1 there is one class. If u=2 there are ceil(w/2) classes: list the two gaps between minority symbols up to permutation and remove equal gaps, which would repeat the word. If u=3, the three gaps are also unordered because the dihedral group on three letters is S3. The only imprimitive gap triple has all coordinates equal. At (3,3) this leaves exactly two classes (3,0,0) and (2,1,0), whereas for w>=4 the triples (w,0,0),(w-1,1,0),(w-2,2,0) already give three. If u>=4, take the one-run word and the two two-run words with A run sizes (i-1,1) and (i-2,2), both with B run sizes (j-1,1). The unequal B runs guarantee primitivity and the A run multisets distinguish the last two classes even under reversal.

Thus, compared with the rotation-only count, the only fixed-content cell that crosses from at least three to fewer than three is (3,3). For example, the directed gap triples (2,1,0) and (2,0,1) are exchanged by reversal, not rotation. All 64 positive contents i,j<=8 were checked independently by enumerating aperiodic binary words and canonicalizing under the full dihedral group.

## Project to elapsed length

Every primitive necklace and its reverse have the same two multiplicities, so separate content classes never merge. The old two-class test remains exact. For a length with two positive solutions to ia+jb=length to have fewer than three classes, both solutions must contribute exactly one. The rotation-only proof still applies and forces length ab+a+b. The extra fixed-content obstruction from (3,3) occurs only when it is the sole positive solution, equivalently a,b>=3. It can exceed ab+a+b only when (a-2)(b-2)<4, giving (3,4) or (3,5) among coprime pairs. The rotation-only exceptions were (2,3), (2,5), and (3,4), each one unit over baseline. Taking the larger cutoff gives the claim.

## Archive joins

- [Tournament doubles and twisted necklaces](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/05-knowledge/results/hadamard_signed_tournament_doubles_twisted_necklace_census_20261212.md) separate a marked physical sign from its cyclic quotient. Here unordered gap triples replace directed ones only after adopting the reflection quotient.
- [Level-five mirrors and cusps](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/level-five-cusps-tournament-mirrors-and-ferrers-hull-coefficients.md) distinguish sign orbits from the remaining labels. Likewise the two loop names remain fixed while reversing their order, rather than being swapped.
- [Geodesic midpoint obstruction](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/geodesic-rotation-parity-tournament-hypergraph-memory-atlas.md) separates a local fixed point from survival of global symmetry. Here (3,0,0) is fixed under reflection up to rotation, while the two directed (2,1,0) arrangements form a pair.
